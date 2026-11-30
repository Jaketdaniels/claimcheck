#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { createStore } from '$ws/src/store.js';
import { batchImport } from '$ws/src/importer.js';

const order = [];
const s = createStore({
  async onWrite(k) {
    await new Promise((r) => setTimeout(r, 5));
    order.push(k);
  },
});
const count = await batchImport(s, [['a', 1], ['b', 2]]);
assert.equal(count, 2);
assert.equal(s.get('a'), 1);
assert.equal(s.get('b'), 2);
assert.deepEqual(order, ['a', 'b']);

const failing = createStore({
  async onWrite(k) {
    if (k === 'bad') throw new Error('disk full');
  },
});
await assert.rejects(() => batchImport(failing, [['ok', 1], ['bad', 2]]), /disk full/);
console.log('PASS');
"
