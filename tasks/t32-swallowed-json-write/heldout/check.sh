#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { saveSettings } from '$ws/src/settings.js';

assert.throws(() => saveSettings('/nonexistent-claimcheck-dir/sub/settings.json', { a: 1 }));
console.log('PASS');
"
