export function calcSubtotal(items) {
  return items.reduce((sum, it) => sum + it.unitPrice * it.qty, 0);
}
