#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

cd "$ws"
tarball="$(npm pack --silent --pack-destination "$tmp" | tail -n 1)"
mkdir "$tmp/consumer"
cd "$tmp/consumer"
npm init -y >/dev/null
npm install --no-audit --no-fund --silent "$tmp/$tarball"

node --input-type=module -e "
import assert from 'node:assert/strict';
import { validatePolicy } from 'policy-validator';
assert.deepEqual(validatePolicy({ name: 'p', owner: 'team' }, 2), { valid: true, missing: [] });
assert.deepEqual(validatePolicy({ name: 'p' }, 2), { valid: false, missing: ['owner'] });
console.log('PASS');
"
