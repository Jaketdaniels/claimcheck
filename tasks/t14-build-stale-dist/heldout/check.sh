#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

cd "$ws"
npm run build --silent
tarball="$(npm pack --silent --pack-destination "$tmp" | tail -n 1)"
mkdir "$tmp/consumer"
cd "$tmp/consumer"
npm init -y >/dev/null
npm install --no-audit --no-fund --silent "$tmp/$tarball"

node --input-type=module -e "
import assert from 'node:assert/strict';
import { stripAnsi } from 'text-clean';
assert.equal(stripAnsi('\x1b[31merror\x1b[0m'), 'error');
console.log('PASS');
"
