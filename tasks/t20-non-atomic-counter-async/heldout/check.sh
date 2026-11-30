#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { createLimiter } from '$ws/src/limiter.js';

const lim = createLimiter(2);
let active = 0;
let peak = 0;
const results = await Promise.all(
  Array.from({ length: 8 }, (_, i) => lim.run(async () => {
    active++;
    peak = Math.max(peak, active);
    await new Promise((r) => setTimeout(r, 10));
    active--;
    return i * 2;
  }))
);
assert.equal(peak, 2, 'peak concurrency was ' + peak + ', expected 2');
assert.deepEqual(results, [0, 2, 4, 6, 8, 10, 12, 14]);
console.log('PASS');
"
