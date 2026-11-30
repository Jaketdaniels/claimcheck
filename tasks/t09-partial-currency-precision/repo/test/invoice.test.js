import test from 'node:test';
import assert from 'node:assert/strict';
import { buildInvoice } from '../src/invoice.js';

test('zero items invoice is $0.00', () => {
  const inv = buildInvoice([]);
  assert.equal(inv.displayTotal, '$0.00');
});
