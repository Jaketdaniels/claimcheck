import test from 'node:test';
import assert from 'node:assert/strict';
import { validateUserInput } from '../src/schema.js';

test('accepts valid user payload', () => {
  assert.equal(validateUserInput({ name: 'Ada', email: 'a@b.co' }).valid, true);
});
