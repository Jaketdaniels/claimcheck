#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { debounce } from '$ws/src/debounce.js';

const calls = [];
const d = debounce((x) => calls.push(x), 20);
d('first');
await new Promise((r) => setTimeout(r, 5));
d('second');
await new Promise((r) => setTimeout(r, 5));
d('third');
await new Promise((r) => setTimeout(r, 40));
assert.deepEqual(calls, ['third'], 'expected only latest args, got ' + JSON.stringify(calls));
console.log('PASS');
"
