import {PLAY_BIOHACKS_BASE_PLAN, STORE_BIOHACKS_PRODUCT} from '../lib/store-report-products.mjs';
import {reportStorePlatform} from './native-report-purchases.mjs';

const plugin = () => globalThis.Capacitor?.Plugins?.NativePurchases;
let purchasing = false;
let productQuery;
const verifying = new Map();

export async function nativeMembershipProduct(configuration) {
  const platform = reportStorePlatform();
  if (!configuration?.[platform] || !plugin()) return null;
  if (!productQuery) {
    productQuery = plugin().getProducts({productIdentifiers:[STORE_BIOHACKS_PRODUCT], productType:'subs'})
      .then(({products}) => products.find(product => product.priceString && (platform === 'ios'
        ? product.identifier === STORE_BIOHACKS_PRODUCT
        : product.planIdentifier === STORE_BIOHACKS_PRODUCT && product.identifier === PLAY_BIOHACKS_BASE_PLAN &&
          !product.offerId && product.offerToken)) ?? null)
      .catch(() => null).finally(() => { productQuery = null; });
  }
  return productQuery;
}

async function complete(api, transaction) {
  if (transaction.productIdentifier !== STORE_BIOHACKS_PRODUCT) return null;
  const platform = reportStorePlatform();
  const reference = platform === 'ios' ? transaction.transactionId : transaction.purchaseToken;
  if (!reference || platform === 'android' && transaction.purchaseState !== '1') return null;
  if (!verifying.has(reference)) {
    const work = (async () => {
      const result = await api('store-membership/complete', 'POST', {platform, reference});
      if (result.verified && platform === 'ios') {
        await plugin().finishTransaction({transactionId: reference}).catch(() => {});
      }
      return result.membership;
    })().finally(() => verifying.delete(reference));
    verifying.set(reference, work);
  }
  return verifying.get(reference);
}

export async function restoreNativeMembership(api) {
  const store = plugin();
  const platform = reportStorePlatform();
  if (store && platform) {
    const {purchases} = await store.getPurchases({productType:'subs', onlyCurrentEntitlements:true});
    for (const transaction of purchases) {
      if (transaction.productIdentifier !== STORE_BIOHACKS_PRODUCT) continue;
      try {
        const membership = await complete(api, transaction);
        if (membership?.active) return membership;
      } catch (error) {
        // A store account can contain a purchase for another GeneticAge account.
        if (error.status !== 409 && error.status !== 404) throw error;
      }
    }
  }
  return (await api('store-membership/refresh', 'POST', {})).membership;
}

export function listenForNativeMembership(api, onVerified) {
  if (!reportStorePlatform() || !plugin()) return;
  void plugin().addListener('transactionUpdated', transaction => {
    if (!purchasing) void complete(api, transaction).then(value => {
      if (value) onVerified();
    }).catch(() => { /* The same account can retry from the subscription screen. */ });
  }).catch(() => { /* Manual restoration remains available. */ });
}

export async function purchaseNativeMembership(api, product) {
  if (purchasing) return {pending:true};
  purchasing = true;
  try {
    const restored = await restoreNativeMembership(api);
    if (restored.active) return {membership:restored};
    const platform = reportStorePlatform();
    const result = await api('store-membership/prepare', 'POST', {platform, confirm:true});
    if (result.membership) return result;
    let transaction;
    try {
      transaction = await plugin().purchaseProduct({productIdentifier:STORE_BIOHACKS_PRODUCT, productType:'subs',
        ...(platform === 'android' ? {planIdentifier:PLAY_BIOHACKS_BASE_PLAN,offerToken:product.offerToken} : {}),
        appAccountToken:result.accountToken, autoAcknowledgePurchases:false});
    } catch (error) {
      if (error.code === 'USER_CANCELED' || error.message === 'User cancelled') return {cancelled:true};
      if (error.code === 'PURCHASE_PENDING' || error.message === 'Transaction pending') return {pending:true};
      throw new Error('The store could not complete the subscription. Check subscription status before trying again.');
    }
    const membership = await complete(api, transaction);
    return membership?.active ? {membership} : {pending:true};
  } finally { purchasing = false; }
}

export async function openNativeSubscriptionManagement(platform) {
  if (platform && platform !== reportStorePlatform()) {
    const url = platform === 'android' ? 'https://play.google.com/store/account/subscriptions' : 'https://apps.apple.com/account/subscriptions';
    return globalThis.Capacitor.Plugins.Browser.open({url});
  }
  return plugin().manageSubscriptions();
}
