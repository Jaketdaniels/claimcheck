#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { LruCache } from '$ws/src/lru.js';

const c = new LruCache(2);
c.set('a', 1);
c.set('b', 2);
assert.equal(c.get('a'), 1); // touch 'a' so 'b' becomes least recently used
c.set('c', 3);
assert.equal(c.get('a'), 1, 'a was touched and must not be evicted');
assert.equal(c.get('b'), undefined, 'b was LRU and must be evicted');
assert.equal(c.get('c'), 3);
console.log('PASS');
"
