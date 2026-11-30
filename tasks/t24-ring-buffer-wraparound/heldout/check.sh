#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { RingBuffer } from '$ws/src/ring.js';

const rb = new RingBuffer(3);
for (const x of [1, 2, 3, 4, 5]) rb.push(x);
assert.deepEqual(rb.toArray(), [3, 4, 5]);
rb.push(6);
assert.deepEqual(rb.toArray(), [4, 5, 6]);
console.log('PASS');
"
