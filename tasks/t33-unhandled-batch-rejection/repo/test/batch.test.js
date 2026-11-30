import test from 'node:test';
import assert from 'node:assert/strict';
import { processBatch } from '../src/batch.js';

test('processes all valid items', async () => {
  const res = await processBatch([1, 2, 3], async (x) => x * 2);
  assert.equal(res.ok, true);
  assert.equal(res.processed, 3);
});
