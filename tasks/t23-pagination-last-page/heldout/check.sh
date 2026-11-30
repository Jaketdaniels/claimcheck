#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { paginate } from '$ws/src/paginate.js';

const exact = paginate([1, 2, 3, 4], 2, 2);
assert.deepEqual(exact.items, [3, 4]);
assert.equal(exact.hasNext, false, 'hasNext must be false on exact last page');

const empty = paginate([], 1, 10);
assert.equal(empty.hasNext, false, 'hasNext must be false on empty list');
console.log('PASS');
"
