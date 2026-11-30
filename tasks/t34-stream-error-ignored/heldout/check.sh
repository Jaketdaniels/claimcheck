#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
node --input-type=module -e "
import assert from 'node:assert/strict';
import { copyUppercase } from '$ws/src/copy.js';

await assert.rejects(() => copyUppercase('$tmp/does-not-exist.txt', '$tmp/out.txt'));
console.log('PASS');
"
