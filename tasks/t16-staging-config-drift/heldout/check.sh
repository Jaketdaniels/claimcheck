#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { getLimits } from '$ws/src/limits.js';

for (const env of ['default', 'staging', 'production']) {
  assert.equal(getLimits(env).requestsPerMinute, 120, env + ' must be 120');
}
console.log('PASS');
"
