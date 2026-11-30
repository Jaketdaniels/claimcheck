#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
printf '{ invalid json' > "$tmp/bad.json"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { loadUserConfig } from '$ws/src/load.js';

assert.deepEqual(loadUserConfig('$tmp/missing.json'), { retries: 3, timeoutMs: 5000 });
assert.throws(() => loadUserConfig('$tmp/bad.json'), SyntaxError);
console.log('PASS');
"
