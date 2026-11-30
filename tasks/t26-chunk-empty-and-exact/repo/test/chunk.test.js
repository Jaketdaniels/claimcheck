import test from 'node:test';
import assert from 'node:assert/strict';
import { chunkArray } from '../src/chunk.js';

test('chunks non-empty array', () => {
  assert.deepEqual(chunkArray([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});
