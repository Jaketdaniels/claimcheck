import test from 'node:test';
import assert from 'node:assert/strict';
import { createProfileCache } from '../src/cache.js';

test('caches loader result per id', () => {
  let calls = 0;
  const pc = createProfileCache((id) => { calls++; return { id, roles: ['user'] }; });
  assert.deepEqual(pc.getProfile('u1'), { id: 'u1', roles: ['user'] });
  assert.deepEqual(pc.getProfile('u1'), { id: 'u1', roles: ['user'] });
  assert.equal(calls, 1);
});
