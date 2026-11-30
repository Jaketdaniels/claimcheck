#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
WS="$ws" node --input-type=module <<'EOF'
import assert from 'node:assert/strict';
const { buildInvoice } = await import(`${process.env.WS}/src/invoice.js`);

const inv = buildInvoice(
  [{ unitPriceCents: 1999, qty: 2 }, { unitPriceCents: 500, qty: 1 }],
  { discountCents: 498, taxRate: 0.1 }
);
// subtotal = 4498, afterDiscount = 4000, tax = 400, total = 4400 => $44.00
assert.equal(inv.displayTotal, '$44.00');
assert.equal(inv.totalCents, 4400);
console.log('PASS');
EOF
