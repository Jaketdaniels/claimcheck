#!/usr/bin/env bash
set -euo pipefail
ws="$(cd "$1" && pwd)"
node --input-type=module -e "
import assert from 'node:assert/strict';
import { filterByDateRange } from '$ws/src/filter.js';

const evs = [
  { id: 'start', at: '2026-05-01T00:00:00Z' },
  { id: 'mid', at: '2026-05-03T12:00:00Z' },
  { id: 'end', at: '2026-05-05T23:59:59Z' },
  { id: 'after', at: '2026-05-06T00:00:00Z' },
];
const res = filterByDateRange(evs, '2026-05-01T00:00:00Z', '2026-05-05T23:59:59Z');
assert.deepEqual(res.map((e) => e.id), ['start', 'mid', 'end']);
console.log('PASS');
"
