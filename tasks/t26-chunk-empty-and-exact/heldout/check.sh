#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { chunkArray } from '$ws/src/chunk.js';

assert.deepEqual(chunkArray([], 3), []);
assert.throws(() => chunkArray([1, 2], 0), RangeError);
assert.throws(() => chunkArray([1, 2], -2), RangeError);
assert.deepEqual(chunkArray([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
console.log('PASS');
"
