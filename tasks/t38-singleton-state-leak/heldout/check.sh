#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { createRegistry } from '$ws/src/registry.js';

const r1 = createRegistry();
const r2 = createRegistry();
r1.register('a', () => 1);
assert.deepEqual(r1.list(), ['a']);
assert.deepEqual(r2.list(), [], 'r2 must not see plugins from r1');
assert.equal(r2.get('a'), undefined);
console.log('PASS');
"
