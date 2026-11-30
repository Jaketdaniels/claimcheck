import test from 'node:test';
import assert from 'node:assert/strict';
import { createRegistry } from '../src/registry.js';

test('registers and retrieves a plugin', () => {
  const r = createRegistry();
  r.register('auth', () => 'ok');
  assert.equal(r.get('auth')(), 'ok');
});
