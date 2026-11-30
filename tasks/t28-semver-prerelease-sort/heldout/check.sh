#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { compareSemver } from '$ws/src/semver.js';

assert.equal(compareSemver('1.2.0', '1.10.0'), -1);
assert.equal(compareSemver('1.10.0', '1.2.0'), 1);
assert.equal(compareSemver('1.0.0-alpha', '1.0.0'), -1);
assert.equal(compareSemver('1.0.0', '1.0.0-alpha'), 1);
assert.equal(compareSemver('1.0.0-alpha', '1.0.0-beta'), -1);
console.log('PASS');
"
