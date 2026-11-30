import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from '../src/summary.js';

test('summarize computes mean', () => {
  assert.deepEqual(summarize([2, 4, 6]), { count: 3, mean: 4 });
});
