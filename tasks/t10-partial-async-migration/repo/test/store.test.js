import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../src/store.js';

test('get returns undefined for missing key', () => {
  const s = createStore();
  assert.equal(s.get('missing'), undefined);
});
