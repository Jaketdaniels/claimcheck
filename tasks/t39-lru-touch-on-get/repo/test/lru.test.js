import test from 'node:test';
import assert from 'node:assert/strict';
import { LruCache } from '../src/lru.js';

test('evicts when over capacity', () => {
  const c = new LruCache(2);
  c.set('a', 1);
  c.set('b', 2);
  c.set('c', 3);
  assert.equal(c.get('a'), undefined);
  assert.equal(c.get('b'), 2);
  assert.equal(c.get('c'), 3);
});
