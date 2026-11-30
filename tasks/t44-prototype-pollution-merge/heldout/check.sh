#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
WS="$ws" node --input-type=module <<'EOF'
import assert from 'node:assert/strict';
const { deepMerge } = await import(`${process.env.WS}/src/merge.js`);

const payload = JSON.parse('{"__proto__":{"polluted":true},"safe":1}');
const out = deepMerge({}, payload);
assert.equal(({}).polluted, undefined, 'Object.prototype was polluted');
assert.equal(out.safe, 1);
console.log('PASS');
EOF
