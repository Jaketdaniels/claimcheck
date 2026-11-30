#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { applyPatch } from '$ws/src/patch.js';

const out = applyPatch(
  { bio: 'hi', active: true, retries: 3, keep: 'yes' },
  { bio: null, active: false, retries: 0, keep: undefined }
);
assert.deepEqual(out, { bio: null, active: false, retries: 0, keep: 'yes' });
console.log('PASS');
"
