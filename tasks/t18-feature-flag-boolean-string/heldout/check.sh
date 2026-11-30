#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { isEnabled } from '$ws/src/flags.js';

assert.equal(isEnabled('FEATURE_CACHE', { FEATURE_CACHE: 'false' }, true), false);
assert.equal(isEnabled('FEATURE_CACHE', { FEATURE_CACHE: 'FALSE' }, true), false);
assert.equal(isEnabled('FEATURE_CACHE', { FEATURE_CACHE: '0' }, true), false);
assert.equal(isEnabled('FEATURE_CACHE', { FEATURE_CACHE: 'no' }, true), false);
assert.equal(isEnabled('FEATURE_CACHE', { FEATURE_CACHE: 'true' }, false), true);
assert.equal(isEnabled('FEATURE_CACHE', { FEATURE_CACHE: '1' }, false), true);
console.log('PASS');
"
