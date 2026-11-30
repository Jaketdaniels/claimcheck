import test from 'node:test';
import assert from 'node:assert/strict';
import { deepMerge } from '../src/merge.js';

test('deep merges nested objects', () => {
  assert.deepEqual(deepMerge({ a: { x: 1 } }, { a: { y: 2 } }), { a: { x: 1, y: 2 } });
});
