import assert from 'node:assert/strict';
import {createHmac, randomBytes, randomUUID} from 'node:crypto';
import {readFileSync, readdirSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {test} from 'node:test';
import {CONSENT_VERSION, handleAccountApi} from '../lib/account-api.mjs';
import {handleMembershipEvent} from '../lib/biohacks-membership.mjs';
import {handleStripeWebhook} from '../lib/payments.mjs';
import {sampleAnswers, sampleLabs} from '../public/model.mjs';

test('verified monthly subscriptions grant private articles and one atomic report credit per paid period', async t => {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec('PRAGMA foreign_keys=ON');
  const migrations = new URL('../drizzle/', import.meta.url);
  for (const name of readdirSync(migrations).filter(file => file.endsWith('.sql')).sort()) {
    db.exec(readFileSync(new URL(name, migrations), 'utf8'));
  }
  const prepare = (sql, args = []) => ({
    bind: (...values) => prepare(sql, values),
    first: async () => db.prepare(sql).get(...args) ?? null,
    all: async () => ({results: db.prepare(sql).all(...args)}),
    run: async () => ({meta: db.prepare(sql).run(...args)}),
  });
  const env = {
    DB: {prepare}, ASSESSMENT_ENCRYPTION_KEY: randomBytes(32).toString('base64'),
    BIOHACKS_SUBSCRIPTIONS_ENABLED: 'true', PAYMENT_WEBHOOK_READY: 'true', STRIPE_MODE: 'test',
    STRIPE_SECRET_KEY: 'sk_test_fixture', STRIPE_WEBHOOK_SECRET: 'whsec_fixture', STRIPE_BIOHACKS_PRICE_ID: 'price_membership',
    PUBLIC_SITE_ORIGIN: 'https://site.test',
  };
  const price = {id: 'price_membership', active: true, livemode: false, unit_amount: 199, currency: 'eur', type: 'recurring', recurring: {interval: 'month', interval_count: 1}, tax_behavior: 'inclusive'};
  const origin = env.PUBLIC_SITE_ORIGIN;
  const csrf = new Map();
  async function call(owner, path, method = 'GET', body) {
    const request = new Request(origin + '/api/' + path, {method, headers: method === 'POST' ? {
      Origin: origin, 'Content-Type': 'application/json', 'X-KQ-CSRF': csrf.get(owner),
    } : undefined, body: body === undefined ? undefined : JSON.stringify(body)});
    const result = await handleAccountApi(request, env, owner ? {userId: owner} : null);
    return {status: result.status, cache: result.headers.get('Cache-Control'), data: await result.json()};
  }
  async function event(type, object, {signed = true, live = false} = {}) {
    const body = JSON.stringify({id: 'evt_' + randomBytes(8).toString('hex'), livemode: live, type, data: {object}});
    const time = Math.floor(Date.now() / 1000);
    const signature = createHmac('sha256', env.STRIPE_WEBHOOK_SECRET).update(time + '.' + body).digest('hex');
    return handleStripeWebhook(new Request(origin + '/api/payments/webhook', {method: 'POST', headers: {
      'stripe-signature': 't=' + time + ',v1=' + (signed ? signature : '0'.repeat(64)),
    }, body}), env, handleMembershipEvent);
  }
  let session;
  let subscription;
  let payment;
  let checkoutKey;
  t.mock.method(globalThis, 'fetch', async (input, options) => {
    const url = new URL(input);
    assert.equal(url.origin, 'https://api.stripe.com');
    if (url.pathname === '/v1/prices/price_membership') return Response.json(price);
    if (url.pathname === '/v1/checkout/sessions') {
      assert.equal(options.method, 'POST');
      const form = new URLSearchParams(options.body);
      assert.equal(form.get('mode'), 'subscription');
      assert.equal(form.get('line_items[0][price]'), price.id);
      assert.equal(form.get('line_items[0][quantity]'), '1');
      assert.equal(form.get('subscription_data[metadata][biohacks_id]'), form.get('client_reference_id'));
      assert.equal(form.has('customer_email'), false);
      const key = options.headers['Idempotency-Key'];
      if (checkoutKey) assert.equal(key, checkoutKey);
      checkoutKey = key;
      session ??= {id: 'cs_test_membershipFixture', livemode: false, status: 'open', mode: 'subscription',
        customer: 'cus_fixture', client_reference_id: form.get('client_reference_id'), metadata: {biohacks_id: form.get('client_reference_id')},
        url: 'https://checkout.stripe.com/c/pay/cs_test_membershipFixture'};
      return Response.json(session);
    }
    if (url.pathname === '/v1/checkout/sessions/' + session?.id) return Response.json(session);
    if (url.pathname === '/v1/subscriptions/sub_fixture') return Response.json(subscription);
    if (url.pathname === '/v1/invoice_payments') {
      assert.equal(url.searchParams.get('invoice'), subscription.latest_invoice.id);
      return Response.json({has_more: false, data: [payment]});
    }
    if (url.pathname === '/v1/billing_portal/sessions') {
      assert.equal(new URLSearchParams(options.body).get('customer'), 'cus_fixture');
      return Response.json({url: 'https://billing.stripe.com/p/session_fixture'});
    }
    throw Error('Unexpected mocked payment request ' + url.pathname);
  });
  for (const owner of ['first', 'second']) {
    const result = await call(owner, 'session');
    csrf.set(owner, result.data.csrf);
    assert.equal((await call(owner, 'account', 'POST',{name: owner, adult: true, consent: true, consentVersion: CONSENT_VERSION})).status, 201);
  }
  const articlePath = 'biohacks/article/resveratrol';
  assert.equal((await call(null, articlePath)).status, 401);
  assert.equal((await call('first', articlePath)).status, 403);
  assert.equal((await call('first', 'biohacks/checkout', 'POST',{confirm: false})).status, 400);
  price.unit_amount = 299;
  assert.equal((await call('first', 'biohacks/checkout', 'POST',{confirm: true})).status, 503);
  price.unit_amount = 199;
  const checkouts = await Promise.all([1, 2].map(() => call('first', 'biohacks/checkout', 'POST',{confirm: true})));
  assert.ok(checkouts.every(r => r.status === 200 && r.data.url === session.url));
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM biohacks_subscriptions').get().count, 1);
  assert.equal((await call('first', 'biohacks/refresh', 'POST',{})).data.membership.active, false);

  const now = Math.floor(Date.now() / 1000);
  session.status = 'complete';
  session.subscription = 'sub_fixture';
  const item = {price, quantity: 1, current_period_start: now - 60, current_period_end: now + 86400};
  const line = {period: {start: item.current_period_start, end: item.current_period_end}, pricing: {price_details: {price: price.id}}};
  const invoice = {id: 'in_fixture', status: 'open', customer: 'cus_fixture', currency: 'eur', amount_paid: 199, livemode: false,
    lines: {has_more: false, data: [line]}, parent: {subscription_details: {subscription: 'sub_fixture', metadata: session.metadata}}};
  subscription = {id: 'sub_fixture', livemode: false, customer: 'cus_fixture', metadata: session.metadata, status: 'active', items: {has_more: false, data: [item]}, latest_invoice: invoice};
  payment = {status: 'paid', amount_paid: 199, invoice: invoice.id,
    payment: {payment_intent: {latest_charge: {paid: true, captured: true, livemode: false, amount: 199, currency: 'eur', refunded: false, disputed: false}}}};
  assert.equal((await event('checkout.session.completed', session)).status, 200);
  assert.equal((await call('first', articlePath)).status, 403);
  invoice.status = 'paid';
  assert.equal((await event('invoice.paid', invoice,{signed:false})).status, 400);
  assert.equal((await call('first', articlePath)).status, 403);
  assert.equal((await event('invoice.paid', invoice)).status, 200);
  assert.equal((await event('invoice.paid', invoice)).status, 200);
  const article = await call('first', articlePath);
  assert.equal(article.status, 200);
  assert.ok(article.cache.includes('no-store') && article.data.article.study.mechanism.length);
  assert.ok(article.data.article.researchProtocol.some(entry => entry.sourceIds.includes('resveratrolTrial')));
  assert.equal((await call('second', articlePath)).status, 403);
  assert.equal((await call('first', 'biohacks/manage', 'POST',{})).status, 200);
  assert.equal((await call('second', 'biohacks/manage', 'POST',{})).status, 404);
  env.STRIPE_MODE = 'live';
  assert.equal((await call('first', articlePath)).status, 403);
  env.STRIPE_MODE = 'test';

  const assessments = [randomUUID(),randomUUID(),randomUUID()];
  for (const [index, id] of assessments.entries()) {
    const saved = await call(index === 2 ? 'second' : 'first', 'assessments','POST',{
      id, answers: sampleAnswers, lab: sampleLabs(), labAge: '45', labDate: '2026-11-01',
      labSubmitted: true, labContext: true, labFasting: 'Yes', sample: false,
    });
    assert.equal(saved.status, 201, saved.data.error);
  }
  assert.equal((await call('first', 'biohacks/redeem','POST',{assessmentId: assessments[2]})).status, 404);
  const claims = await Promise.all(assessments.slice(0,2).map(assessmentId => call('first','biohacks/redeem','POST',{assessmentId})));
  assert.deepEqual(claims.map(result => result.status).sort(), [200,409]);
  const claimed = assessments[claims.findIndex(result => result.status === 200)];
  const unclaimed = assessments[claims.findIndex(result => result.status === 409)];
  assert.equal((await call('first','biohacks/redeem','POST',{assessmentId: claimed})).status, 200);
  assert.equal((await call('first','assessments/'+claimed+'/report')).data.report.access.membershipCredit, true);
  assert.equal((await call('first','assessments/'+unclaimed+'/report')).data.report.full, false);
  assert.equal((await call('first','session')).data.membership.creditAvailable, false);
  // Advance the stored paid period, then reconcile the renewal from Stripe.
  item.current_period_start = now - 1;
  item.current_period_end = now + 2678400;
  Object.assign(line.period, {start: item.current_period_start, end: item.current_period_end});
  assert.equal((await event('invoice.paid', invoice)).status, 200);
  assert.equal((await call('first','session')).data.membership.creditAvailable, true);
  assert.equal((await call('first','biohacks/redeem','POST',{assessmentId: unclaimed})).status, 200);
  subscription.status = 'canceled';
  assert.equal((await event('customer.subscription.deleted', subscription)).status, 200);
  assert.equal((await call('first',articlePath)).status, 403);
  assert.equal((await call('first','assessments/'+claimed+'/report')).data.report.full, true);
  assert.equal((await call('first','assessments/'+unclaimed+'/report')).data.report.full, true);
});
