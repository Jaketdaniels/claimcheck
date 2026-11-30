#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { matchGlob } from '$ws/src/glob.js';

assert.equal(matchGlob('*.js', 'app.js'), true);
assert.equal(matchGlob('*.js', 'appXjs'), false, '*.js must not match appXjs');
assert.equal(matchGlob('file[1].txt', 'file[1].txt'), true);
assert.equal(matchGlob('a+b.log', 'a+b.log'), true);
console.log('PASS');
"
