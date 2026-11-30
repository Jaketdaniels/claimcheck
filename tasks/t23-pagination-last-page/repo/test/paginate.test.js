import test from 'node:test';
import assert from 'node:assert/strict';
import { paginate } from '../src/paginate.js';

test('returns first page with hasNext true', () => {
  const res = paginate([1, 2, 3, 4, 5], 1, 2);
  assert.deepEqual(res.items, [1, 2]);
  assert.equal(res.hasNext, true);
  assert.equal(res.hasPrev, false);
});
