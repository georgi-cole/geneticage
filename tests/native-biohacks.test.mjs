import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { exportPKCS8, generateKeyPair } from 'jose';
import { completeNativeMembership, nativeMembershipReportAccess, prepareNativeMembership,
  redeemNativeMembershipReport, refreshNativeMembership } from '../lib/native-biohacks.mjs';
import { cancelNativeOrder, prepareNativeOrder } from '../lib/store-report-orders.mjs';

test('Play subscription periods unlock content and deliver exactly one durable report credit', async t => {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec('PRAGMA foreign_keys=ON');
  for (const name of readdirSync('drizzle').filter(name => name.endsWith('.sql')).sort()) {
    db.exec(readFileSync(`drizzle/${name}`, 'utf8'));
  }
  function prepare(sql, args = []) {
    return {
      bind: (...values) => prepare(sql, values),
      async first() { return db.prepare(sql).get(...args) ?? null; },
      async run() { return {meta: db.prepare(sql).run(...args)}; },
    };
  }
  const key = (await generateKeyPair('RS256', {extractable:true})).privateKey;
  const env = {
    DB: {prepare}, ASSESSMENT_ENCRYPTION_KEY: randomBytes(32).toString('base64'),
    NATIVE_BIOHACKS_STORAGE: 'true', NATIVE_BIOHACKS_PURCHASES: 'true',
    NATIVE_REPORT_ORDER_STORAGE: 'true', NATIVE_REPORT_PURCHASES: 'true',
    GOOGLE_PLAY_BILLING_KEY: JSON.stringify({type:'service_account', client_email:'subscriptions@fixture.iam.gserviceaccount.com',
      private_key:await exportPKCS8(key)}),
  };
  const insertProfile = db.prepare("INSERT INTO profiles VALUES (?,'Fixture','v1','2026-01-01','2026-01-01')");
  for (const user of ['first', 'second']) insertProfile.run(user);
  const insertAssessment = db.prepare("INSERT INTO assessments(id,user_id,created_at,payload,model_version,report) VALUES (?,'first','2026-01-01','fixture','fixture','fixture')");
  const [a, b, c] = Array.from({length:3}, () => randomUUID());
  for (const id of [a, b, c]) insertAssessment.run(id);
  const {accountToken} = await prepareNativeMembership(env, 'first', 'android');
  await prepareNativeMembership(env, 'second', 'android');
  const data = {
    subscriptionState:'SUBSCRIPTION_STATE_PENDING',
    acknowledgementState:'ACKNOWLEDGEMENT_STATE_PENDING',
    externalAccountIdentifiers:{obfuscatedExternalAccountId:accountToken},
    latestOrderId:'pending-order',
    lineItems:[{productId:'biohacks_plus_monthly', offerDetails:{basePlanId:'monthly'},
      expiryTime:new Date(Date.now()+86400000).toISOString(), autoRenewingPlan:{autoRenewEnabled:true}}],
  };
  let acknowledgements = 0;
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input);
    if (url.hostname === 'oauth2.googleapis.com') return Response.json({access_token:'fixture', expires_in:300});
    assert.equal(url.hostname, 'androidpublisher.googleapis.com');
    if (url.pathname.endsWith(':acknowledge')) {
      assert.equal(db.prepare("SELECT status FROM native_biohacks_subscriptions WHERE user_id='first'").get().status, 'active');
      acknowledgements++;
      data.acknowledgementState = 'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED';
      return new Response(null, {status:204});
    }
    return Response.json(data);
  });
  const receipt = {platform:'android', reference:'play-subscription-fixture-token'};
  const complete = (user = 'first') => completeNativeMembership(env, user, receipt);
  assert.equal((await complete()).verified, false);
  await assert.rejects(complete('second'), {status:409});
  data.subscriptionState = 'SUBSCRIPTION_STATE_ACTIVE';
  assert.equal((await complete()).verified, false, 'A deprecated pending order ID cannot grant a credit.');
  data.lineItems[0].latestSuccessfulOrderId = 'paid-period-1';
  data.lineItems[0].offerDetails.basePlanId = 'other-plan';
  await assert.rejects(complete(), {status:409});
  data.lineItems[0].offerDetails.basePlanId = 'monthly';
  assert.equal((await complete()).membership.creditAvailable, true);
  assert.equal((await complete()).membership.active, true);
  assert.equal(acknowledgements, 1);
  const orderId = randomUUID();
  await prepareNativeOrder(env, 'first', a, 'android', orderId);
  await assert.rejects(redeemNativeMembershipReport(env, 'first', a), {status:409});
  await cancelNativeOrder(env, 'first', orderId);
  const results = await Promise.allSettled([a, b].map(id => redeemNativeMembershipReport(env, 'first', id)));
  assert.equal(results.filter(result => result.status === 'fulfilled').length, 1);
  const redeemed = results[0].status === 'fulfilled' ? a : b;
  assert.deepEqual(await prepareNativeOrder(env, 'first', redeemed, 'android', randomUUID()), {purchased:true});
  db.prepare('DELETE FROM assessments WHERE id=?').run(redeemed);
  await assert.rejects(redeemNativeMembershipReport(env, 'first', c), {status:409}, 'Deleting the assessment preserves the spent credit.');
  data.lineItems[0].latestSuccessfulOrderId = 'paid-period-2';
  assert.equal((await refreshNativeMembership(env, 'first')).creditAvailable, true);
  await redeemNativeMembershipReport(env, 'first', c);
  data.subscriptionState = 'SUBSCRIPTION_STATE_EXPIRED';
  assert.equal((await refreshNativeMembership(env, 'first')).active, false);
  assert.equal(await nativeMembershipReportAccess(env, 'first', c), true);
});
