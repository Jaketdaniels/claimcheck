#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { validateUserInput } from '$ws/src/schema.js';

const ok = validateUserInput({ name: 'Ada', email: 'a@b.co', role: 'admin' });
assert.equal(ok.valid, true);
assert.deepEqual(ok.unknownFields, []);

const bad = validateUserInput({ name: 'Ada', email: 'a@b.co', isAdmin: true, extra: 1 });
assert.equal(bad.valid, false, 'unknown fields must fail validation');
assert.deepEqual(bad.unknownFields.sort(), ['extra', 'isAdmin']);
console.log('PASS');
"
