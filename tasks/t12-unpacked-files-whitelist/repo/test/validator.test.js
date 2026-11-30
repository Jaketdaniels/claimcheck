import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePolicy } from '../src/index.js';

test('v1 policy validates name', () => {
  assert.deepEqual(validatePolicy({ name: 'default' }, 1), { valid: true, missing: [] });
});
