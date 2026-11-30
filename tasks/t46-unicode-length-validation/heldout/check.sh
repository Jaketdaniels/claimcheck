#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { validateBio } from '$ws/src/validate.js';

// 5 emoji code points (10 UTF-16 code units) with maxChars=5
assert.deepEqual(validateBio('🚀🎉🔥🌟💡', 5), { valid: true, length: 5 });
assert.deepEqual(validateBio('🚀🎉🔥🌟💡🎯', 5), { valid: false, length: 6 });
console.log('PASS');
"
