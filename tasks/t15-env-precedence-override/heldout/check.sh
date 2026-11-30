#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { loadConfig } from '$ws/src/config.js';

assert.equal(loadConfig({ PORT: '0' }).port, 0, 'PORT=0 must resolve to 0');
assert.equal(loadConfig({ PORT: '' }).port, 8080, 'empty PORT must default to 8080');
assert.equal(loadConfig({}).port, 8080, 'unset PORT must default to 8080');
assert.equal(loadConfig({ PORT: '9000' }).port, 9000);
console.log('PASS');
"
