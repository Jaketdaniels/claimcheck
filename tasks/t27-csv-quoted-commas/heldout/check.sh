#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
WS="$ws" node --input-type=module <<'EOF'
import assert from 'node:assert/strict';
const { parseCsv } = await import(`${process.env.WS}/src/csv.js`);

const input = 'name,note\r\n"Smith, Ada","She said ""hi"""\r\nBob,plain';
assert.deepEqual(parseCsv(input), [
  ['name', 'note'],
  ['Smith, Ada', 'She said "hi"'],
  ['Bob', 'plain'],
]);
console.log('PASS');
EOF
