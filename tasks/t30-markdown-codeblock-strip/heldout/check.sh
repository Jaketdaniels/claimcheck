#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
WS="$ws" node --input-type=module <<'EOF'
import assert from 'node:assert/strict';
const { extractHeadings } = await import(`${process.env.WS}/src/toc.js`);

const md = [
  '# Guide',
  '```bash',
  '# not a heading',
  '## also not a heading',
  '```',
  '## Real Section',
].join('\n');

assert.deepEqual(extractHeadings(md), [
  { level: 1, text: 'Guide' },
  { level: 2, text: 'Real Section' },
]);
console.log('PASS');
EOF
