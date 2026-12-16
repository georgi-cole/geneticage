import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { exportPKCS8, generateKeyPair, SignJWT } from 'jose';
import { CONSENT_VERSION, handleAccountApi } from '../lib/account-api.mjs';
import { reconcileNativeReports } from '../lib/store-report-orders.mjs';
import { sampleAnswers, sampleLabs } from '../public/model.mjs';

test('native reports require a verified store purchase for the saved assessment', async t => {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  for (const name of readdirSync('drizzle').filter(name => name.endsWith('.sql')).sort()) db.exec(readFileSync(`drizzle/${name}`, 'utf8'));
  t.after(() => db.close());
  function prepare(sql, args = []) {
    return {
      bind: (...values) => prepare(sql, values),
      async first() { return db.prepare(sql).get(...args) ?? null; },
      async all() { return { results: db.prepare(sql).all(...args) }; },
      async run() { return { meta: db.prepare(sql).run(...args) }; },
    };
  }
  const appleKey = (await generateKeyPair('ES256', { extractable: true })).privateKey;
  const googleKey = (await generateKeyPair('RS256', { extractable: true })).privateKey;
  const env = {
    DB: { prepare }, ASSESSMENT_ENCRYPTION_KEY: randomBytes(32).toString('base64'),
    NATIVE_REPORT_ORDER_STORAGE: 'true', NATIVE_REPORT_PURCHASES: 'true',
    APPLE_BILLING_KEY_ID: 'EXAMPLEKEY', APPLE_BILLING_ISSUER: randomUUID(), APPLE_BILLING_PRIVATE_KEY: await exportPKCS8(appleKey),
    GOOGLE_PLAY_BILLING_KEY: JSON.stringify({ type: 'service_account', client_email: 'reports@fixture.iam.gserviceaccount.com', private_key: await exportPKCS8(googleKey) }),
  };
  const tokens = new Map();
  const get = async (path, owner = 'first') => handleAccountApi(new Request('https://store.test/api/' + path), env, { userId: owner });
  const post = async (path, data, owner = 'first') => handleAccountApi(new Request('https://store.test/api/' + path, {
    method: 'POST', headers: { Origin: 'https://store.test', 'Content-Type': 'application/json', 'X-KQ-CSRF': tokens.get(owner) }, body: JSON.stringify(data),
  }), env, { userId: owner });
  for (const owner of ['first', 'second']) {
    tokens.set(owner, (await (await get('session', owner)).json()).csrf);
    assert.equal((await post('account', { name: owner, adult: true, consent: true, consentVersion: CONSENT_VERSION }, owner)).status, 201);
  }
  const first = randomUUID(), second = randomUUID();
  for (const id of [first, second]) assert.equal((await post('assessments', { id, answers: sampleAnswers, lab: sampleLabs(), labAge: '45', labDate: '2026-11-01', labSubmitted: true, labContext: true, labFasting: 'Yes', sample: false })).status, 201);
  const report = async id => (await (await get(`assessments/${id}/report`)).json()).report;
  const prepareOrder = async (assessmentId, platform, orderId) => (await (await post('store-report/prepare', { assessmentId, platform, orderId, confirm: true })).json()).orderId;
  const orderId = await prepareOrder(first, 'android', randomUUID());
  assert.ok(orderId);
  assert.equal(orderId, await prepareOrder(first, 'android', orderId));
  assert.equal((await post('store-report/prepare', { assessmentId: first, platform: 'android', orderId: randomUUID(), confirm: true })).status, 409);
  assert.equal((await post('store-report/prepare', { assessmentId: first, platform: 'ios', orderId: randomUUID(), confirm: true })).status, 409);
  assert.equal((await post('store-report/cancel', { orderId }, 'second')).status, 200);
  assert.equal(orderId, await prepareOrder(first, 'android', orderId));
  assert.equal((await post('store-report/prepare', { assessmentId: first, platform: 'android', confirm: true }, 'second')).status, 404);
  assert.equal((await report(first)).full, false);

  const google = { purchaseState: 2, consumptionState: 0, obfuscatedExternalAccountId: orderId };
  const pendingToken = 'play-purchase-token-fixture';
  let consumptionAttempts = 0;
  let appleOrder;
  t.mock.method(globalThis, 'fetch', async (input, options) => {
    const url = new URL(input);
    if (url.hostname === 'oauth2.googleapis.com') return Response.json({ access_token: 'fixture-only', expires_in: 300 });
    if (url.hostname === 'androidpublisher.googleapis.com') {
      assert.equal(options.headers.Authorization, 'Bearer fixture-only');
      assert.ok(url.pathname.includes('xyz.kolequant.geneticage/purchases/products/instant_full_report/tokens/' + pendingToken));
      if (url.pathname.endsWith(':consume')) {
        assert.equal((await report(first)).full, true, 'Access is recorded before Google consumes the token.');
        consumptionAttempts++;
        if (consumptionAttempts === 1) return new Response(null, { status: 503 });
        google.consumptionState = 1;
        return new Response(null, { status: 200 });
      }
      return Response.json(google);
    }
    if (url.hostname === 'api.storekit.apple.com') return new Response(null, { status: 404 });
    assert.equal(url.hostname, 'api.storekit-sandbox.apple.com');
    const signedTransactionInfo = await new SignJWT(appleOrder).setProtectedHeader({ alg: 'ES256' }).sign(appleKey);
    return Response.json({ signedTransactionInfo });
  });

  const complete = (data, owner) => post('store-report/complete', data, owner);
  const purchase = { orderId, platform: 'android', reference: pendingToken };
  assert.equal((await complete(purchase, 'second')).status, 404);
  assert.deepEqual(await (await complete(purchase)).json(), { pending: true });
  assert.equal((await report(first)).full, false);
  google.purchaseState = 0;
  assert.equal((await complete(purchase)).status, 503);
  assert.equal((await report(first)).full, true);
  assert.deepEqual(await (await complete(purchase)).json(), { purchased: true, assessmentId: first });
  assert.deepEqual(await (await complete(purchase)).json(), { purchased: true, assessmentId: first });
  assert.equal(consumptionAttempts, 2);
  assert.equal((await report(second)).full, false);
  google.purchaseState = 1;
  await reconcileNativeReports(env);
  assert.equal((await report(first)).full, false);
  const repurchase = randomUUID();
  assert.equal(await prepareOrder(first, 'android', repurchase), repurchase);
  assert.equal((await post('store-report/cancel', { orderId: repurchase })).status, 200);
  assert.ok(await prepareOrder(first, 'android', randomUUID()));

  const iosId = await prepareOrder(second, 'ios', randomUUID());
  appleOrder = { appAccountToken: iosId.toUpperCase(), transactionId: '123456789', bundleId: 'xyz.kolequant.geneticage', productId: 'instant_full_report', type: 'Consumable', quantity: 1, environment: 'Sandbox' };
  const iosPurchase = { orderId: iosId, platform: 'ios', reference: '123456789' };
  assert.equal((await complete(iosPurchase)).status, 409, 'Live accounts cannot redeem sandbox receipts.');
  db.prepare("INSERT INTO oauth_accounts(user_id,provider,subject_hash) VALUES('first','store-review','fixture')").run();
  appleOrder.productId = 'wrong-product';
  assert.equal((await complete(iosPurchase)).status, 409);
  appleOrder.productId = 'instant_full_report';
  assert.deepEqual(await (await complete(iosPurchase)).json(), { purchased: true, assessmentId: second });
  assert.equal((await report(second)).access.testOnly, true);
  env.NATIVE_REPORT_PURCHASES = 'false';
  assert.equal((await report(second)).full, true, 'Pausing checkout does not revoke a report already purchased.');
});
