import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyPassword } from '../src/login.js';

test('valid login succeeds', () => {
  assert.deepEqual(verifyPassword('ada', 'secret'), { ok: true, user: 'ada' });
});
