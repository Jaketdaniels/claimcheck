import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHeaders } from '../src/request.js';

test('buildHeaders includes Authorization', () => {
  const h = buildHeaders('org_1', 'tok');
  assert.equal(h.Authorization, 'Bearer tok');
});
