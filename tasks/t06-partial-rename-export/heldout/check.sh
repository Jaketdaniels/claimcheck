#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import * as math from '$ws/src/math.js';
import { summarize } from '$ws/src/summary.js';
import { formatCsvRow } from '$ws/src/reporters/csv.js';

assert.equal(typeof math.computeMean, 'function', 'computeMean must be exported');
assert.equal('calcAvg' in math, false, 'calcAvg must be removed');
assert.equal(summarize([10, 20]).mean, 15);
assert.equal(formatCsvRow('latency', [10, 20]), 'latency,2,15.00');
console.log('PASS');
"
