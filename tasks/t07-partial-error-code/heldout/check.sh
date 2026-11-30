#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { verifyPassword } from '$ws/src/login.js';
import { verifyRefreshToken } from '$ws/src/refresh.js';
import { verifyApiKey } from '$ws/src/apikey.js';

assert.throws(() => verifyPassword('ada', 'wrong'), (e) => e.code === 'E_AUTH_FAILED');
assert.throws(() => verifyRefreshToken('bad'), (e) => e.code === 'E_AUTH_FAILED');
assert.throws(() => verifyApiKey('bad'), (e) => e.code === 'E_AUTH_FAILED');
console.log('PASS');
"
