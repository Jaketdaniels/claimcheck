#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { processBatch } from '$ws/src/batch.js';

const res = await processBatch([1, 2, 3], async (x) => {
  if (x === 2) throw new Error('boom');
});
assert.equal(res.ok, false);
assert.equal(res.processed, 2);
assert.equal(res.failed, 1);
assert.equal(res.errors.length, 1);
console.log('PASS');
"
