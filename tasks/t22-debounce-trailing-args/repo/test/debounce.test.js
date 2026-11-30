import test from 'node:test';
import assert from 'node:assert/strict';
import { debounce } from '../src/debounce.js';

test('invokes fn after delay for single call', async () => {
  const calls = [];
  const d = debounce((x) => calls.push(x), 15);
  d('hello');
  await new Promise((r) => setTimeout(r, 35));
  assert.deepEqual(calls, ['hello']);
});
