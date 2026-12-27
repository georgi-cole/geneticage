import {BIOHACKS_AMOUNT, BIOHACKS_CURRENCY} from '../public/longevity/plan.mjs';
import {PaymentError, checkoutUrl, originFor, paymentLiveMode, stripe} from './payments.mjs';

const fail = (status, message) => { throw new PaymentError(status, message); };
const mode = env => Number(paymentLiveMode(env));
const clock = () => Math.floor(Date.now() / 1000);
const providerId = (value, prefix) => typeof value === 'string' && value.startsWith(prefix + '_') && /^[a-zA-Z0-9_]+$/.test(value);
const checkoutId = id => typeof id === 'string' && /^[a-f0-9-]{36}$/i.test(id);

export function membershipCheckoutEnabled(env) {
  const keyMode = mode(env) ? 'live' : 'test';
  return env.BIOHACKS_SUBSCRIPTIONS_ENABLED === 'true' && env.PAYMENT_WEBHOOK_READY === 'true' &&
    providerId(env.STRIPE_BIOHACKS_PRICE_ID, 'price') && (env.STRIPE_SECRET_KEY || '').startsWith(`sk_${keyMode}_`) &&
    (env.STRIPE_WEBHOOK_SECRET || '').startsWith('whsec_') && Boolean(originFor(env));
}

function currentSubscription(env, owner) {
  return env.DB.prepare("SELECT * FROM biohacks_subscriptions WHERE user_id=?1 AND live_mode=?2 AND status IN ('pending','active','past_due') LIMIT 1").bind(owner, mode(env)).first();
}

export async function membershipAccess(env, owner) {
  const row = await currentSubscription(env, owner);
  const active = row?.status === 'active' && row.period_start <= clock() && row.period_end > clock();
  const redeemed = active && await env.DB.prepare('SELECT assessment_id FROM biohacks_report_credits WHERE user_id=?1 AND live_mode=?2 AND period_start=?3').bind(owner, mode(env), row.period_start).first();
  return {active, creditAvailable: Boolean(active && !redeemed), periodEnd: active ? row.period_end : null, canManage: Boolean(row?.customer_id), pending: row?.status === 'pending'};
}

async function hasMembershipReport(env, owner, assessmentId) {
  return Boolean(await env.DB.prepare('SELECT assessment_id FROM biohacks_report_credits WHERE user_id=?1 AND live_mode=?2 AND assessment_id=?3').bind(owner, mode(env), assessmentId).first());
}

export async function redeemMembershipReport(env, owner, assessmentId) {
  const now = clock();
  await env.DB.prepare(`INSERT INTO biohacks_report_credits (user_id, live_mode, assessment_id, period_start)
    SELECT m.user_id,m.live_mode,a.id,m.period_start
    FROM biohacks_subscriptions m JOIN assessments a ON a.user_id=m.user_id
    WHERE m.user_id=?1 AND m.live_mode=?2 AND a.id=?3 AND m.status='active' AND m.period_start<=?4 AND m.period_end>?4
    AND NOT EXISTS (SELECT 1 FROM report_orders o WHERE o.user_id=m.user_id AND o.live_mode=m.live_mode AND o.assessment_id=a.id AND o.status IN ('creating','open','processing','paid','disputed'))
    ON CONFLICT DO NOTHING`).bind(owner, mode(env), assessmentId, now).run();
  if (!await hasMembershipReport(env, owner, assessmentId)) fail(409, 'No report credit is available for this assessment. Check your subscription and any pending purchase.');
}

function validPrice(price, id, liveMode) {
  return price?.id === id && Number(price.livemode) === liveMode && price.type === 'recurring' &&
    price.unit_amount === BIOHACKS_AMOUNT && price.currency === BIOHACKS_CURRENCY &&
    price.recurring?.interval === 'month' && price.recurring.interval_count === 1;
}

async function verifiedInvoice(env, invoice, customer, item, liveMode) {
  if (!providerId(invoice?.id, 'in') || invoice.status !== 'paid' || invoice.customer !== customer ||
    invoice.currency !== BIOHACKS_CURRENCY || invoice.amount_paid !== BIOHACKS_AMOUNT || Number(invoice.livemode) !== liveMode) return false;
  const lines = invoice.lines?.data;
  if (invoice.lines?.has_more || lines?.length !== 1 || lines[0].pricing?.price_details?.price !== item.price.id ||
    lines[0].period?.start !== item.current_period_start || lines[0].period?.end !== item.current_period_end) return false;
  const payments = await stripe(env, `invoice_payments?invoice=${invoice.id}&status=paid&expand[]=data.payment.payment_intent.latest_charge`);
  const payment = payments.data?.[0];
  const intent = payment?.payment?.payment_intent;
  const charge = intent?.latest_charge;
  const paid = payments.has_more === false && payments.data?.length === 1 && payment.status === 'paid' &&
    payment.invoice === invoice.id && payment.amount_paid === BIOHACKS_AMOUNT && charge?.paid === true &&
    charge.captured === true && charge.amount === BIOHACKS_AMOUNT && charge.currency === BIOHACKS_CURRENCY &&
    Number(charge.livemode) === liveMode && charge.refunded === false;
  if (!paid || !charge.disputed) return paid;
  if (!providerId(intent.id, 'pi')) return false;
  const disputes = await stripe(env, `disputes?payment_intent=${intent.id}&limit=100`);
  return disputes.has_more === false && disputes.data?.length > 0 &&
    disputes.data.every(dispute => ['won','warning_closed'].includes(dispute.status));
}

async function reconcileSubscription(env, row, subscriptionId) {
  const version = await env.DB.prepare('UPDATE biohacks_subscriptions SET verify_version=verify_version+1 WHERE id=?1 RETURNING verify_version').bind(row.id).first();
  if (!version) return;
  const subscription = await stripe(env, `subscriptions/${subscriptionId}?expand[]=latest_invoice`);
  const item = subscription.items?.data?.[0];
  if (subscription.id !== subscriptionId || subscription.metadata?.biohacks_id !== row.id ||
    Number(subscription.livemode) !== row.live_mode || !providerId(subscription.customer, 'cus') ||
    (row.customer_id && row.customer_id !== subscription.customer) || subscription.items?.has_more ||
    subscription.items?.data?.length !== 1 || item.quantity !== 1 || !validPrice(item.price, row.price_id, row.live_mode)) {
    fail(409, 'The subscription needs review. Access has not changed.');
  }
  const paid = subscription.status === 'active' && !subscription.pause_collection &&
    Number.isInteger(item.current_period_start) && Number.isInteger(item.current_period_end) &&
    item.current_period_end > item.current_period_start &&
    await verifiedInvoice(env, subscription.latest_invoice, subscription.customer, item, row.live_mode);
  const ended = ['canceled', 'incomplete_expired'].includes(subscription.status);
  const status = paid ? 'active' : ended ? 'ended' : 'past_due';
  await env.DB.prepare(`UPDATE biohacks_subscriptions
    SET subscription_id=?1,customer_id=?2,status=?3,period_start=?4,period_end=?5
    WHERE id=?6 AND verify_version=?7`).bind(subscriptionId, subscription.customer, status,
      paid ? item.current_period_start : null, paid ? item.current_period_end : null, row.id, version.verify_version).run();
  return subscription;
}

async function reconcileSession(env, row) {
  const session = await stripe(env, 'checkout/sessions/' + row.session_id);
  if (session.id !== row.session_id || session.mode !== 'subscription' || session.metadata?.biohacks_id !== row.id ||
    session.client_reference_id !== row.id || Number(session.livemode) !== row.live_mode) {
    fail(409, 'The subscription checkout needs review.');
  }
  if (session.status === 'expired') {
    await env.DB.prepare("UPDATE biohacks_subscriptions SET status='ended' WHERE id=?1 AND status='pending' AND subscription_id IS NULL").bind(row.id).run();
  } else if (session.status === 'complete' && providerId(session.subscription, 'sub')) {
    await reconcileSubscription(env, row, session.subscription);
  }
  return session;
}

export async function startMembership(env, owner) {
  if (!membershipCheckoutEnabled(env)) fail(503, 'Subscriptions are currently unavailable.');
  let row = await currentSubscription(env, owner);
  if (row?.status === 'pending' && row.session_id) {
    const previous = await reconcileSession(env, row);
    if (previous.status === 'open') return {url: checkoutUrl(previous.url)};
    row = await currentSubscription(env, owner);
  }
  if (row && (row.status !== 'pending' || row.session_id)) fail(409, 'You already have a subscription in progress. Check your membership before starting again.');
  if (!row) {
    const price = await stripe(env, 'prices/' + env.STRIPE_BIOHACKS_PRICE_ID);
    if (!price.active || !validPrice(price, env.STRIPE_BIOHACKS_PRICE_ID, mode(env)) ||
      (env.STRIPE_AUTOMATIC_TAX !== 'false' && price.tax_behavior !== 'inclusive')) fail(503, 'The monthly price is temporarily unavailable.');
    await env.DB.prepare("INSERT INTO biohacks_subscriptions (id,user_id,live_mode,price_id,status) VALUES (?1,?2,?3,?4,'pending') ON CONFLICT DO NOTHING")
      .bind(crypto.randomUUID(), owner, mode(env), price.id).run();
    row = await currentSubscription(env, owner);
    if (!row || row.status !== 'pending') fail(409, 'A subscription is already in progress.');
    if (row.session_id) {
      const current = await reconcileSession(env, row);
      if (current.status === 'open') return {url: checkoutUrl(current.url)};
      fail(409, 'Refresh subscription status before trying again.');
    }
  }
  const origin = originFor(env);
  const session = await stripe(env, 'checkout/sessions', {method: 'POST', idempotencyKey: 'biohacks-' + row.id, form: {
    mode: 'subscription', client_reference_id: row.id, 'payment_method_types[0]': 'card',
    'line_items[0][price]': row.price_id, 'line_items[0][quantity]': '1', 'metadata[biohacks_id]': row.id,
    'subscription_data[metadata][biohacks_id]': row.id, 'automatic_tax[enabled]': env.STRIPE_AUTOMATIC_TAX === 'false' ? 'false' : 'true',
    success_url: origin + '/?biohacks=complete#biohacks-plus', cancel_url: origin + '/?biohacks=cancelled#biohacks-plus',
  }});
  if (!providerId(session.id, 'cs') || Number(session.livemode) !== row.live_mode) fail(503, 'Could not open subscription checkout.');
  const url = checkoutUrl(session.url);
  await env.DB.prepare('UPDATE biohacks_subscriptions SET session_id=?1 WHERE id=?2 AND session_id IS NULL').bind(session.id, row.id).run();
  return {url};
}

export async function refreshMembership(env, owner) {
  const row = await currentSubscription(env, owner);
  if (row?.subscription_id) await reconcileSubscription(env, row, row.subscription_id);
  else if (row?.session_id) await reconcileSession(env, row);
  return membershipAccess(env, owner);
}

export async function manageMembership(env, owner) {
  const row = await currentSubscription(env, owner);
  if (!providerId(row?.customer_id, 'cus') || !originFor(env)) fail(404, 'No subscription billing account is available.');
  const {url} = await stripe(env, 'billing_portal/sessions', {method: 'POST', form: {
    customer: row.customer_id, return_url: originFor(env) + '/#biohacks-plus',
  }});
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'billing.stripe.com') fail(503, 'Could not open subscription management.');
  return {url: parsed.href};
}

export async function protectMembershipDeletion(env, owner) {
  const row = await currentSubscription(env, owner);
  if (!row) return;
  if (row.subscription_id) {
    const subscription = await reconcileSubscription(env, row, row.subscription_id);
    if (subscription?.status === 'canceled' || subscription?.cancel_at_period_end === true) return;
  } else if (row.session_id) {
    const providerSession = await reconcileSession(env, row);
    if (providerSession.status === 'expired') return;
    if (providerSession.status === 'open') {
      const expired = await stripe(env, `checkout/sessions/${row.session_id}/expire`, {method: 'POST', form: {}});
      if (expired.id === row.session_id && expired.status === 'expired') return;
    }
  }
  fail(409, 'Cancel Biohacks Plus in Manage subscription before deleting your account.');
}

export async function handleMembershipEvent(env, event) {
  if (Number(event.livemode) !== mode(env)) return;
  const object = event.data.object;
  let subscriptionId;
  let trackingId;
  if (event.type.startsWith('checkout.session.') && object.mode === 'subscription' && checkoutId(object.metadata?.biohacks_id)) {
    const row = await env.DB.prepare('SELECT * FROM biohacks_subscriptions WHERE id=?1 AND live_mode=?2').bind(object.metadata.biohacks_id, Number(event.livemode)).first();
    if (!row || row.status === 'ended') return;
    if (!row.session_id) fail(503, 'Subscription checkout is still being prepared.');
    if (row.session_id === object.id) await reconcileSession(env, row);
    return;
  }
  if (event.type.startsWith('customer.subscription.')) {
    subscriptionId = object.id;
    trackingId = object.metadata?.biohacks_id;
  } else if (['invoice.paid','invoice.payment_failed','invoice.voided'].includes(event.type)) {
    subscriptionId = object.parent?.subscription_details?.subscription;
    trackingId = object.parent?.subscription_details?.metadata?.biohacks_id;
  } else if (['charge.refunded','charge.dispute.created','charge.dispute.closed','charge.dispute.updated'].includes(event.type)) {
    const charge = event.type === 'charge.refunded' ? object : providerId(object.charge, 'ch') ? await stripe(env, 'charges/' + object.charge) : null;
    if (!providerId(charge?.customer, 'cus')) return;
    const row = await env.DB.prepare("SELECT * FROM biohacks_subscriptions WHERE customer_id=?1 AND live_mode=?2 AND status IN ('active','past_due') LIMIT 1").bind(charge.customer, Number(event.livemode)).first();
    if (row?.subscription_id) await reconcileSubscription(env, row, row.subscription_id);
    return;
  }
  if (!providerId(subscriptionId, 'sub')) return;
  const row = await env.DB.prepare("SELECT * FROM biohacks_subscriptions WHERE live_mode=?1 AND status!='ended' AND (subscription_id=?2 OR (subscription_id IS NULL AND id=?3)) LIMIT 1")
    .bind(Number(event.livemode), subscriptionId, checkoutId(trackingId) ? trackingId : null).first();
  if (row) await reconcileSubscription(env, row, subscriptionId);
}
