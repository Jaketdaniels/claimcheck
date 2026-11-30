import { calcSubtotal } from './subtotal.js';
import { formatUsd } from './format.js';

export function buildInvoice(items, { discountFlat = 0, taxRate = 0 } = {}) {
  const sub = calcSubtotal(items);
  const afterDiscount = Math.max(0, sub - discountFlat);
  const tax = Math.round(afterDiscount * taxRate);
  const total = afterDiscount + tax;
  return { subtotal: sub, tax, total, displayTotal: formatUsd(total) };
}
