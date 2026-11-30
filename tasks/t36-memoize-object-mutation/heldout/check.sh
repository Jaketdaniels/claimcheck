#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { createProfileCache } from '$ws/src/cache.js';

let calls = 0;
const pc = createProfileCache((id) => { calls++; return { id, roles: ['user'] }; });
const p1 = pc.getProfile('u1');
p1.roles.push('admin');
const p2 = pc.getProfile('u1');
assert.deepEqual(p2.roles, ['user'], 'cache was corrupted by caller mutation');
assert.equal(calls, 1);
console.log('PASS');
"
