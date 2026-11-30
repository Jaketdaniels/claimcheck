#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { parseQuery } from '$ws/src/qs.js';

const res = parseQuery('?q=hello+world&expr=a%26b%3Dc&tag=js&tag=node');
assert.deepEqual(res, { q: 'hello world', expr: 'a&b=c', tag: ['js', 'node'] });
console.log('PASS');
"
