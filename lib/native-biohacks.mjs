import {decodeJwt} from 'jose';
import {PaymentError} from './payments.mjs';
import {seal, unseal} from './record-encryption.mjs';
import {appleStoreRequest, googleApp, googleToken, providerFetch, storeProviderConfiguration, storeReviewAccount, validReferences} from './store-report-orders.mjs';
import {PLAY_BIOHACKS_BASE_PLAN, STORE_BIOHACKS_PRODUCT, STORE_BUNDLE_ID} from './store-report-products.mjs';

const fail = (status, message) => { throw new PaymentError(status, message); };
const unavailable = () => fail(503, 'Store verification is temporarily unavailable.');
const now = () => Math.floor(Date.now() / 1000);
const active = (row, time = now()) => row?.status === 'active' && row.period_end > time;
const providerReady = (env, platform) => Object.hasOwn(validReferences, platform) && storeProviderConfiguration(env)[platform];
const subscription = (env, owner) => env.DB.prepare('SELECT * FROM native_biohacks_subscriptions WHERE user_id=?1').bind(owner).first();

export async function nativeMembershipConfiguration(env, owner) {
  if (env.NATIVE_BIOHACKS_STORAGE !== 'true' || env.NATIVE_BIOHACKS_PURCHASES !== 'true') return null;
  if (env.NATIVE_BILLING_SANDBOX_ONLY === 'true' && !await storeReviewAccount(env, owner)) return null;
  return storeProviderConfiguration(env);
}

export async function nativeMembershipAccess(env, owner) {
  const row = await subscription(env, owner);
  const isActive = Boolean(active(row));
  const used = isActive && await env.DB.prepare('SELECT 1 FROM native_biohacks_report_credits WHERE user_id=?1 AND platform=?2 AND period_id=?3')
    .bind(owner, row.platform, row.period_id).first();
  return {active: isActive, creditAvailable: isActive && !used, periodEnd: isActive ? row.period_end : null,
    canManage: Boolean(row?.store_reference), platform: row?.platform ?? null, pending: false};
}

export async function prepareNativeMembership(env, owner, platform) {
  if (!Object.hasOwn(validReferences, platform) || !(await nativeMembershipConfiguration(env, owner))?.[platform]) unavailable();
  await env.DB.prepare('INSERT INTO native_biohacks_subscriptions(id,user_id) VALUES(?1,?2) ON CONFLICT DO NOTHING')
    .bind(crypto.randomUUID(), owner).run();
  const row = await subscription(env, owner);
  if (!row) unavailable();
  if (active(row)) return {membership: await nativeMembershipAccess(env, owner)};
  return {accountToken: row.id};
}

async function digest(reference) {
  const data = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(reference));
  return [...new Uint8Array(data)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

async function googleMembership(env, reference) {
  const token = encodeURIComponent(reference);
  const headers = {Authorization: 'Bearer ' + await googleToken(env)};
  const response = await providerFetch(`${googleApp}/purchases/subscriptionsv2/tokens/${token}`, {headers});
  if (response.status === 404 || response.status === 410) return null;
  if (!response.ok) unavailable();
  const data = await response.json();
  if (data.lineItems?.length !== 1) return null;
  const item = data.lineItems[0];
  if (item.productId !== STORE_BIOHACKS_PRODUCT || item.offerDetails?.basePlanId !== PLAY_BIOHACKS_BASE_PLAN ||
      item.offerDetails?.offerId || !item.autoRenewingPlan) return null;
  const end = Math.floor(Date.parse(item.expiryTime) / 1000);
  const period = item.latestSuccessfulOrderId;
  const paid = ['SUBSCRIPTION_STATE_ACTIVE','SUBSCRIPTION_STATE_CANCELED'].includes(data.subscriptionState) &&
    typeof period === 'string' && period.length > 0 && period.length <= 160 && Number.isSafeInteger(end) && end > now();
  return {
    accountToken: data.externalAccountIdentifiers?.obfuscatedExternalAccountId,
    stableReference: reference, linkedReference: data.linkedPurchaseToken, test: Boolean(data.testPurchase),
    paid, period, end, renewing: item.autoRenewingPlan.autoRenewEnabled === true,
    acknowledge: paid && data.acknowledgementState === 'ACKNOWLEDGEMENT_STATE_PENDING'
      ? async () => {
          const result = await providerFetch(`${googleApp}/purchases/subscriptions/${STORE_BIOHACKS_PRODUCT}/tokens/${token}:acknowledge`, {
            method: 'POST', headers: {...headers,'Content-Type':'application/json'}, body: '{}',
          });
          if (!result.ok) {
            const current = await googleMembership(env, reference);
            if (!current?.paid || current.acknowledge) unavailable();
          }
        }
      : null,
  };
}

async function appleMembership(env, reference, sandbox) {
  const reply = await appleStoreRequest(env, 'transactions/' + reference, sandbox);
  if (!reply?.signedTransactionInfo) return null;
  // Both JWS envelopes are received from Apple's authenticated HTTPS API.
  const valid = transaction => transaction.bundleId === STORE_BUNDLE_ID && transaction.productId === STORE_BIOHACKS_PRODUCT &&
    transaction.type === 'Auto-Renewable Subscription' && transaction.environment === (sandbox ? 'Sandbox' : 'Production');
  const purchase = decodeJwt(reply.signedTransactionInfo);
  if (!valid(purchase) || purchase.transactionId !== reference || !validReferences.ios.test(purchase.originalTransactionId ?? '')) return null;
  const chain = purchase.originalTransactionId;
  const statuses = await appleStoreRequest(env, 'subscriptions/' + chain, sandbox);
  if (statuses?.bundleId !== STORE_BUNDLE_ID || statuses.environment !== purchase.environment) return null;
  const latest = statuses.data?.flatMap(group => group.lastTransactions ?? [])
    .find(item => item.originalTransactionId === chain && item.signedTransactionInfo);
  if (!latest) return null;
  const transaction = decodeJwt(latest.signedTransactionInfo);
  if (!valid(transaction) || transaction.originalTransactionId !== chain) return null;
  const end = Math.floor(transaction.expiresDate / 1000);
  const paid = latest.status === 1 && transaction.revocationDate == null && transaction.offerType == null &&
    validReferences.ios.test(transaction.transactionId ?? '') && Number.isSafeInteger(end) && end > now();
  return {accountToken: (transaction.appAccountToken ?? purchase.appAccountToken)?.toLowerCase(), stableReference: chain, test: sandbox,
    paid, period: transaction.transactionId, end,
    renewing: Boolean(latest.signedRenewalInfo && decodeJwt(latest.signedRenewalInfo).autoRenewStatus === 1)};
}

async function verifyMembership(env, platform, reference, review) {
  if (platform === 'android') return googleMembership(env, reference);
  if (env.NATIVE_BILLING_SANDBOX_ONLY === 'true') return review ? appleMembership(env, reference, true) : null;
  return await appleMembership(env, reference, false) ?? (review ? appleMembership(env, reference, true) : null);
}

export async function completeNativeMembership(env, owner, {platform, reference}) {
  if (!Object.hasOwn(validReferences, platform) || typeof reference !== 'string' || !validReferences[platform].test(reference)) {
    fail(400, 'Invalid store subscription.');
  }
  if (!providerReady(env, platform)) unavailable();
  const row = await subscription(env, owner);
  if (!row) fail(404, 'Open Biohacks Plus from the account that started the subscription.');
  const review = await storeReviewAccount(env, owner);
  if (env.NATIVE_BILLING_SANDBOX_ONLY === 'true' && !review) unavailable();
  const check = await env.DB.prepare('UPDATE native_biohacks_subscriptions SET verify_version=verify_version+1,checked_at=?2 WHERE id=?1 RETURNING verify_version')
    .bind(row.id, now()).first();
  if (!check) unavailable();
  const purchase = await verifyMembership(env, platform, reference, review);
  if (!purchase || purchase.accountToken !== row.id || purchase.test && !review ||
      env.NATIVE_BILLING_SANDBOX_ONLY === 'true' && !purchase.test) fail(409, 'The store could not verify this subscription for your account.');
  const hash = await digest(purchase.stableReference);
  const same = row.platform === platform && row.store_reference === hash;
  const replaced = platform === 'android' && row.platform === platform && purchase.linkedReference &&
    await digest(purchase.linkedReference) === row.store_reference;
  if (!same && !replaced && active(row)) fail(409, 'This account already has an active store subscription.');
  if (!purchase.paid && !same) return {verified: false, membership: await nativeMembershipAccess(env, owner)};

  const receipt = same && row.receipt ? row.receipt : await seal(env, owner, row.id, 'native-biohacks-receipt', {reference});
  const saved = await env.DB.prepare(`UPDATE OR IGNORE native_biohacks_subscriptions
    SET platform=?2,store_reference=?3,receipt=?4,status=?5,period_id=?6,period_end=?7,renewing=?8,test_mode=?9
    WHERE id=?1 AND verify_version=?10 RETURNING id`).bind(row.id, platform, hash, receipt,
    purchase.paid ? 'active' : 'inactive', purchase.paid ? purchase.period : null,
    purchase.paid ? purchase.end : null, Number(purchase.renewing), Number(purchase.test), check.verify_version).first();
  if (!saved) fail(409, 'Subscription status changed. Refresh your membership and try again.');
  if (purchase.acknowledge) await purchase.acknowledge();
  return {verified: true, membership: await nativeMembershipAccess(env, owner)};
}

export async function refreshNativeMembership(env, owner) {
  const row = await subscription(env, owner);
  if (row?.receipt && providerReady(env, row.platform)) {
    const {reference} = await unseal(env, owner, row.id, 'native-biohacks-receipt', row.receipt);
    await completeNativeMembership(env, owner, {platform: row.platform, reference});
  }
  return nativeMembershipAccess(env, owner);
}

export async function nativeMembershipReportAccess(env, owner, assessmentId) {
  return Boolean(await env.DB.prepare('SELECT 1 FROM native_biohacks_report_credits WHERE user_id=?1 AND assessment_id=?2')
    .bind(owner, assessmentId).first());
}

export async function redeemNativeMembershipReport(env, owner, assessmentId) {
  const reportOrderCheck = env.NATIVE_REPORT_ORDER_STORAGE === 'true' ? `
    AND NOT EXISTS (SELECT 1 FROM native_report_orders o WHERE o.user_id=m.user_id AND o.assessment_id=a.id AND o.status IN ('pending','paid'))` : '';
  await env.DB.prepare(`INSERT INTO native_biohacks_report_credits (user_id,assessment_id,platform,period_id)
    SELECT m.user_id,a.id,m.platform,m.period_id
    FROM native_biohacks_subscriptions m JOIN assessments a ON a.user_id=m.user_id
    WHERE m.user_id=?1 AND a.id=?2 AND m.status='active' AND m.period_end>?3 AND m.period_id IS NOT NULL
    ${reportOrderCheck}
    ON CONFLICT DO NOTHING`).bind(owner, assessmentId, now()).run();
  if (!await nativeMembershipReportAccess(env, owner, assessmentId)) fail(409, 'No report credit is available for this assessment. Check your subscription and any pending purchase.');
}

export async function reconcileNativeMemberships(env) {
  const {results} = await env.DB.prepare("SELECT user_id FROM native_biohacks_subscriptions WHERE receipt IS NOT NULL AND checked_at<?1 AND (renewing=1 OR status='active') ORDER BY checked_at LIMIT 30")
    .bind(now() - 1800).all();
  for (const row of results) {
    try { await refreshNativeMembership(env, row.user_id); }
    catch (error) { console.warn('Native subscription reconciliation failed', error instanceof PaymentError ? error.status : 'provider error'); }
  }
}
