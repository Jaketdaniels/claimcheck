import test from 'node:test';
import assert from 'node:assert/strict';
import { applyPatch } from '../src/patch.js';

test('updates truthy fields and skips undefined', () => {
  const out = applyPatch({ name: 'a', count: 5 }, { name: 'b', count: undefined });
  assert.deepEqual(out, { name: 'b', count: 5 });
});
