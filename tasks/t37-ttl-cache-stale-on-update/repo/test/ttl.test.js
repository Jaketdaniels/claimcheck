import test from 'node:test';
import assert from 'node:assert/strict';
import { createTtlCache } from '../src/ttl.js';

test('expires entries after ttlMs', () => {
  let t = 1000;
  const c = createTtlCache({ ttlMs: 100, now: () => t });
  c.set('a', 1);
  assert.equal(c.get('a'), 1);
  t += 100;
  assert.equal(c.get('a'), undefined);
});
