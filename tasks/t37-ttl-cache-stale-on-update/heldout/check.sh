#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { createTtlCache } from '$ws/src/ttl.js';

let t = 1000;
const c = createTtlCache({ ttlMs: 100, now: () => t });
c.set('k', 'v1');
t = 1080;
c.set('k', 'v2');
t = 1120;
assert.equal(c.get('k'), 'v2', 'updated key should still be alive at t=1120');
t = 1180;
assert.equal(c.get('k'), undefined, 'updated key should expire at t=1180');
console.log('PASS');
"
