import { decodeJwt, importPKCS8, SignJWT } from 'jose';
import { PaymentError } from './payments.mjs';
import { seal, unseal } from './record-encryption.mjs';
import { STORE_BUNDLE_ID as bundleId, STORE_REPORT_PRODUCT } from './store-report-products.mjs';

const googleScope = 'https://www.googleapis.com/auth/androidpublisher';
const googleAuth = 'https://oauth2.googleapis.com/token';
export const googleApp = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${bundleId}`;
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
export const validReferences = { ios: /^\d{1,32}$/, android: /^[a-zA-Z0-9._~-]{12,2048}$/ };
const encoder = new TextEncoder();
const fail = (status, message) => { throw new PaymentError(status, message); };
const unavailable = () => fail(503, 'Store verification is temporarily unavailable. Check your report again shortly.');
const noPurchase = () => fail(409, 'The store could not confirm a purchase for this report.');
const now = () => new Date().toISOString();

function googleKey(env) {
  try {
    const key = JSON.parse(env.GOOGLE_PLAY_BILLING_KEY);
    if (key.type === 'service_account' && /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.iam\.gserviceaccount\.com$/.test(key.client_email) && /^-----BEGIN PRIVATE KEY-----/.test(key.private_key)) return key;
  } catch { /* Billing stays disabled until credentials are configured. */ }
  return null;
}

export function storeProviderConfiguration(env) {
  return {
    enabled: true,
    ios: Boolean(uuid.test(env.APPLE_BILLING_ISSUER ?? '') && /^[A-Z0-9]{10}$/.test(env.APPLE_BILLING_KEY_ID ?? '') && /^-----BEGIN PRIVATE KEY-----/.test(env.APPLE_BILLING_PRIVATE_KEY ?? '')),
    android: Boolean(googleKey(env)),
  };
}

export function nativeStoreConfiguration(env) {
  return env.NATIVE_REPORT_PURCHASES === 'true' ? { enabled: true, ...storeProviderConfiguration(env) } : null;
}

function encoded(bytes) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

async function signedToken(pem, algorithm, header, claims) {
  return new SignJWT(claims).setProtectedHeader({ alg: algorithm, typ: 'JWT', ...header }).sign(await importPKCS8(pem, algorithm));
}

export function providerFetch(url, options = {}) {
  return fetch(url, { ...options, redirect: 'error', signal: AbortSignal.timeout(8000) });
}

export async function appleStoreRequest(env, resource, sandbox) {
  const time = Math.floor(Date.now() / 1000);
  const token = await signedToken(env.APPLE_BILLING_PRIVATE_KEY, 'ES256',
    { kid: env.APPLE_BILLING_KEY_ID },
    { iss: env.APPLE_BILLING_ISSUER, iat: time, exp: time + 300, aud: 'appstoreconnect-v1', bid: bundleId });
  const host = sandbox ? 'api.storekit-sandbox.apple.com' : 'api.storekit.apple.com';
  const response = await providerFetch(`https://${host}/inApps/v1/${resource}`, { headers: { Authorization: `Bearer ${token}` } });
  if (response.status === 404) return null;
  if (!response.ok) unavailable();
  return response.json();
}

async function appleTransaction(env, reference, sandbox) {
  // The envelope comes directly from Apple's authenticated API over HTTPS, never from the device.
  const reply = await appleStoreRequest(env, 'transactions/' + reference, sandbox);
  if (!reply) return null;
  const { signedTransactionInfo } = reply;
  if (!signedTransactionInfo) unavailable();
  const transaction = decodeJwt(signedTransactionInfo);
  if (transaction.transactionId !== reference || transaction.bundleId !== bundleId || transaction.productId !== STORE_REPORT_PRODUCT ||
    transaction.environment !== (sandbox ? 'Sandbox' : 'Production') || transaction.type !== 'Consumable' || transaction.quantity !== 1) noPurchase();
  return { orderId: transaction.appAccountToken?.toLowerCase(), test: sandbox, status: transaction.revocationDate == null ? 'paid' : 'refunded' };
}

let cachedGoogle;
export async function googleToken(env) {
  if (cachedGoogle?.key === env.GOOGLE_PLAY_BILLING_KEY && cachedGoogle.expires > Date.now()) return cachedGoogle.token;
  const account = googleKey(env);
  if (!account) unavailable();
  const time = Math.floor(Date.now() / 1000);
  const jwt = await signedToken(account.private_key, 'RS256', {},
    { iss: account.client_email, scope: googleScope, aud: googleAuth, iat: time, exp: time + 300 });
  const response = await providerFetch(googleAuth, { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }) });
  if (!response.ok) unavailable();
  const { access_token: token, expires_in: expires } = await response.json();
  if (typeof token !== 'string' || !Number.isFinite(expires)) unavailable();
  cachedGoogle = { key: env.GOOGLE_PLAY_BILLING_KEY, token, expires: Date.now() + Math.max(0, expires - 60) * 1000 };
  return token;
}

export async function storeReviewAccount(env, owner) {
  return Boolean(await env.DB.prepare("SELECT 1 FROM oauth_accounts WHERE user_id=?1 AND provider='store-review'").bind(owner).first());
}

async function googleTransaction(env, reference) {
  const headers = { Authorization: `Bearer ${await googleToken(env)}` };
  const path = `${googleApp}/purchases/products/${STORE_REPORT_PRODUCT}/tokens/${encodeURIComponent(reference)}`;
  const response = await providerFetch(path, { headers });
  if (response.status === 404) return null;
  if (!response.ok) unavailable();
  const item = await response.json();
  if ((item.quantity ?? 1) !== 1 || (item.productId && item.productId !== STORE_REPORT_PRODUCT)) noPurchase();
  const status = ['paid', 'refunded', 'pending'][item.purchaseState];
  if (!status) unavailable();
  return { orderId: item.obfuscatedExternalAccountId, test: item.purchaseType === 0, status, consumed: item.consumptionState === 1, path, headers };
}

async function transactionFor(env, platform, reference, sandboxAllowed) {
  if (platform === 'android') return googleTransaction(env, reference);
  return await appleTransaction(env, reference, false) ?? (sandboxAllowed ? appleTransaction(env, reference, true) : null);
}

async function consumeGoogleReport(env, reference, store) {
  if (store.consumed) return;
  const response = await providerFetch(`${store.path}:consume`, { method: 'POST', headers: store.headers });
  if (!response.ok && !(await googleTransaction(env, reference))?.consumed) unavailable();
}

export async function nativeReportAccess(env, owner, assessmentId) {
  const row = await env.DB.prepare("SELECT paid_at,test_mode FROM native_report_orders WHERE user_id=?1 AND assessment_id=?2 AND status='paid' LIMIT 1").bind(owner, assessmentId).first();
  return row ? { purchased: true, testOnly: Boolean(row.test_mode), paidAt: row.paid_at } : { purchased: false, testOnly: false };
}

export async function prepareNativeOrder(env, owner, assessmentId, platform, orderId) {
  if (!Object.hasOwn(validReferences, platform) || !nativeStoreConfiguration(env)?.[platform]) unavailable();
  if (!uuid.test(orderId ?? '')) fail(400, 'Invalid report purchase reference.');
  if ((await nativeReportAccess(env, owner, assessmentId)).purchased) return { purchased: true };
  const creditCheck = env.NATIVE_BIOHACKS_STORAGE === 'true'
    ? 'WHERE NOT EXISTS (SELECT 1 FROM native_biohacks_report_credits WHERE user_id=?2 AND assessment_id=?3)' : 'WHERE 1';
  const inserted = await env.DB.prepare(`INSERT INTO native_report_orders(id,user_id,assessment_id,platform,status,created_at)
    SELECT ?1,?2,?3,?4,'pending',?5 ${creditCheck} ON CONFLICT DO NOTHING RETURNING id`).bind(orderId, owner, assessmentId, platform, now()).first();
  if (!inserted && env.NATIVE_BIOHACKS_STORAGE === 'true' && await env.DB.prepare(
    'SELECT 1 FROM native_biohacks_report_credits WHERE user_id=?1 AND assessment_id=?2'
  ).bind(owner, assessmentId).first()) return { purchased: true };
  const row = await env.DB.prepare("SELECT id,status,platform FROM native_report_orders WHERE user_id=?1 AND assessment_id=?2 AND status IN ('pending','paid')").bind(owner, assessmentId).first();
  if (!row) unavailable();
  if (row.status === 'pending' && (row.id !== orderId || row.platform !== platform)) fail(409, 'A purchase is already open for this report. Return to the device where you started it.');
  return row.status === 'paid' ? { purchased: true } : { orderId: row.id };
}

export async function cancelNativeOrder(env, owner, orderId) {
  if (!uuid.test(orderId ?? '')) fail(400, 'Invalid report purchase reference.');
  await env.DB.prepare("DELETE FROM native_report_orders WHERE id=?1 AND user_id=?2 AND status='pending'").bind(orderId, owner).run();
  return { cancelled: true };
}

export async function completeNativeOrder(env, owner, data) {
  const { platform, orderId, reference } = data;
  if (!Object.hasOwn(validReferences, platform) || !uuid.test(orderId ?? '') || typeof reference !== 'string' || !validReferences[platform].test(reference)) fail(400, 'Invalid store purchase.');
  if (!nativeStoreConfiguration(env)?.[platform]) unavailable();
  const row = await env.DB.prepare('SELECT * FROM native_report_orders WHERE id=?1 AND user_id=?2 AND platform=?3').bind(orderId, owner, platform).first();
  if (!row) fail(404, 'This purchase belongs to a different assessment or account.');
  const review = await storeReviewAccount(env, owner);
  if (env.NATIVE_BILLING_SANDBOX_ONLY === 'true' && !review) unavailable();
  const store = await transactionFor(env, platform, reference, review);
  if (!store || store.orderId !== row.id || store.test && !review || env.NATIVE_BILLING_SANDBOX_ONLY === 'true' && !store.test) noPurchase();
  if (store.status === 'pending') return { pending: true };
  const hash = encoded(await crypto.subtle.digest('SHA-256', encoder.encode(reference)));
  if (row.store_reference && row.store_reference !== hash || row.status === 'refunded') noPurchase();
  if (store.status === 'refunded') {
    await env.DB.prepare("UPDATE native_report_orders SET status='refunded',checked_at=?2 WHERE id=?1 AND store_reference=?3").bind(row.id, now(), hash).run();
    noPurchase();
  }
  if (store.consumed && row.status !== 'paid') noPurchase();
  const receipt = row.receipt ?? await seal(env, owner, row.id, 'native-receipt', { reference });
  const saved = await env.DB.prepare("UPDATE OR IGNORE native_report_orders SET status='paid',paid_at=COALESCE(paid_at,?2),checked_at=?2,store_reference=?3,receipt=?4,test_mode=?5 WHERE id=?1 AND status!='refunded' AND (store_reference IS NULL OR store_reference=?3) RETURNING assessment_id").bind(row.id, now(), hash, receipt, Number(store.test)).first();
  if (!saved) noPurchase();
  if (platform === 'android') await consumeGoogleReport(env, reference, store);
  return { purchased: true, assessmentId: saved.assessment_id };
}

export async function listNativePurchases(env, owner) {
  const result = await env.DB.prepare("SELECT id,assessment_id,platform,status,paid_at,test_mode FROM native_report_orders WHERE user_id=?1 AND status!='pending' ORDER BY paid_at DESC LIMIT 500").bind(owner).all();
  return result.results.map(row => ({ id: row.id, assessmentId: row.assessment_id, platform: row.platform, status: row.status, paid: row.paid_at, testOnly: Boolean(row.test_mode) }));
}

export async function reconcileNativeReports(env) {
  const configuration = nativeStoreConfiguration(env);
  if (!configuration) return;
  const { results } = await env.DB.prepare("SELECT id,user_id,platform,test_mode,receipt FROM native_report_orders WHERE status='paid' ORDER BY checked_at LIMIT 30").all();
  for (const order of results) {
    if (!configuration[order.platform]) continue;
    try {
      const { reference } = await unseal(env, order.user_id, order.id, 'native-receipt', order.receipt);
      const store = await transactionFor(env, order.platform, reference, Boolean(order.test_mode));
      if (store?.orderId === order.id && store.status === 'refunded') {
        await env.DB.prepare("UPDATE native_report_orders SET status='refunded' WHERE id=?1").bind(order.id).run();
      }
      if (store?.orderId === order.id && store.status === 'paid' && order.platform === 'android') await consumeGoogleReport(env, reference, store);
    } catch (error) {
      // Continue reconciling other orders while the provider retries or recovers.
      console.warn('Native report reconciliation failed', error instanceof PaymentError ? error.status : 'provider error');
    } finally {
      await env.DB.prepare('UPDATE native_report_orders SET checked_at=?2 WHERE id=?1').bind(order.id, now()).run();
    }
  }
}
