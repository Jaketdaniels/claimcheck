#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { parseDotenv } from '$ws/src/parse.js';

const parsed = parseDotenv([
  'TOKEN=abc==',
  'DB_URL=postgres://host/db?sslmode=require&pool=5',
  'COLOR="#ff00aa"',
  'PLAIN=hello # inline comment',
].join('\n'));

assert.equal(parsed.TOKEN, 'abc==');
assert.equal(parsed.DB_URL, 'postgres://host/db?sslmode=require&pool=5');
assert.equal(parsed.COLOR, '#ff00aa');
assert.equal(parsed.PLAIN, 'hello');
console.log('PASS');
"
