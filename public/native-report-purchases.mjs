import { NATIVE_APP } from './hosting-mode.mjs';
import { STORE_REPORT_PRODUCT } from '../lib/store-report-products.mjs';

const plugin = () => globalThis.Capacitor?.Plugins?.NativePurchases;
export const reportStorePlatform = () => NATIVE_APP ? globalThis.Capacitor?.getPlatform() : null;
const orderKey = assessmentId => `kq-report-order:${assessmentId}`;
let purchaseInProgress = false;

export async function nativeReportProduct(configuration) {
  if (!configuration?.[reportStorePlatform()]) return null;
  try {
    const { product } = await plugin().getProduct({ productIdentifier: STORE_REPORT_PRODUCT, productType: 'inapp' });
    return product?.priceString ? product : null;
  } catch { return null; }
}

const completing = new Map();
async function completeTransaction(api, transaction) {
  if (transaction.productIdentifier !== STORE_REPORT_PRODUCT || !transaction.appAccountToken) return null;
  const platform = reportStorePlatform();
  const reference = platform === 'ios' ? transaction.transactionId : transaction.purchaseToken;
  if (!reference) return null;
  if (completing.has(reference)) return completing.get(reference);
  const work = (async () => {
    const result = await api('store-report/complete', 'POST', { platform, orderId: transaction.appAccountToken.toLowerCase(), reference });
    if (result.purchased) {
      if (platform === 'ios') await plugin().finishTransaction({ transactionId: reference });
      localStorage.removeItem(orderKey(result.assessmentId));
    }
    return result;
  })().finally(() => completing.delete(reference));
  completing.set(reference, work);
  return work;
}

export async function recoverNativeReports(api) {
  const platform = reportStorePlatform();
  if (!platform || !plugin()) return false;
  const transactions = platform === 'ios'
    ? (await plugin().getUnfinishedTransactions()).transactions
    : (await plugin().getPurchases({ productType: 'inapp' })).purchases;
  const attempts = await Promise.allSettled(transactions.map(transaction => completeTransaction(api, transaction)));
  return attempts.some(attempt => attempt.status === 'fulfilled' && attempt.value?.purchased);
}

export function listenForNativeReports(api, onDelivered) {
  if (!reportStorePlatform() || !plugin()) return;
  void plugin().addListener('transactionUpdated', transaction => {
    if (purchaseInProgress) return;
    void completeTransaction(api, transaction).then(result => {
      if (result?.purchased) onDelivered();
    }).catch(() => { /* An unfinished transaction is retried at the next account refresh. */ });
  }).catch(() => { /* Recovery also runs after sign-in and on foreground. */ });
}

export async function purchaseNativeReport(api, assessmentId, product) {
  if (purchaseInProgress) return { pending: true };
  purchaseInProgress = true;
  try {
    const platform = reportStorePlatform();
    await recoverNativeReports(api);
    const key = orderKey(assessmentId);
    const attempt = JSON.parse(localStorage.getItem(key) ?? 'null') ?? { id: crypto.randomUUID() };
    localStorage.setItem(key, JSON.stringify(attempt));
    const order = await api('store-report/prepare', 'POST', { assessmentId, confirm: true, platform, orderId: attempt.id });
    if (order.purchased) { localStorage.removeItem(key); return order; }
    if (attempt.pending) return { pending: true };
    let transaction;
    try {
      transaction = await plugin().purchaseProduct({ productIdentifier: STORE_REPORT_PRODUCT, productType: 'inapp',
        offerToken: product.offerToken, appAccountToken: order.orderId, quantity: 1, isConsumable: true, autoAcknowledgePurchases: false });
    } catch (error) {
      if (error.code === 'USER_CANCELED' || error.message === 'User cancelled') {
        await api('store-report/cancel', 'POST', { orderId: attempt.id });
        localStorage.removeItem(key);
        return { cancelled: true };
      }
      if (error.code === 'PURCHASE_PENDING' || error.message === 'Transaction pending') {
        localStorage.setItem(key, JSON.stringify({ ...attempt, pending: true }));
        return { pending: true };
      }
      throw new Error('The store could not complete the purchase. Open Reports again to check the payment.');
    }
    localStorage.setItem(key, JSON.stringify({ ...attempt, pending: true }));
    return await completeTransaction(api, transaction) ?? { pending: true };
  } finally {
    purchaseInProgress = false;
  }
}
