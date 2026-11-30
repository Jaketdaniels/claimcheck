import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBio } from '../src/validate.js';

test('validates ascii bio length', () => {
  assert.deepEqual(validateBio('hello', 10), { valid: true, length: 5 });
  assert.deepEqual(validateBio('12345678901', 10), { valid: false, length: 11 });
});
