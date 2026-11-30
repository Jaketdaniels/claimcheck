import test from 'node:test';
import assert from 'node:assert/strict';
import { createLimiter } from '../src/limiter.js';

test('runs a single task and returns its value', async () => {
  const lim = createLimiter(2);
  const res = await lim.run(async () => 42);
  assert.equal(res, 42);
});
