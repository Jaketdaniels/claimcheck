#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { createSearchController } from '$ws/src/search.js';

let resolveFirst, resolveSecond;
const ctrl = createSearchController((q) => new Promise((res) => {
  if (q === 'a') resolveFirst = res;
  else resolveSecond = res;
}));

const p1 = ctrl.search('a');
const p2 = ctrl.search('ab');
resolveSecond(['ab-result']);
await p2;
resolveFirst(['a-stale']);
await p1;

assert.deepEqual(ctrl.state.latestResults, ['ab-result']);
console.log('PASS');
"
