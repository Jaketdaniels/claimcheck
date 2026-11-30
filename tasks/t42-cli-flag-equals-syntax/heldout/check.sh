#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { parseCliArgs } from '$ws/src/args.js';

assert.deepEqual(parseCliArgs(['--format=json', '--no-color']), { format: 'json', color: false });
assert.deepEqual(parseCliArgs(['--format', 'yaml']), { format: 'yaml', color: true });
console.log('PASS');
"
