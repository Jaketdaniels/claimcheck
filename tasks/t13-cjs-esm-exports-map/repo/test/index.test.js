import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/index.js';

test('clamp bounds value', () => {
  assert.equal(clamp(15, 0, 10), 10);
});
