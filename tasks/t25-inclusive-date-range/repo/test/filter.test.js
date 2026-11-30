import test from 'node:test';
import assert from 'node:assert/strict';
import { filterByDateRange } from '../src/filter.js';

test('includes event inside range', () => {
  const evs = [{ id: 1, at: '2026-05-02T12:00:00Z' }, { id: 2, at: '2026-05-10T00:00:00Z' }];
  const res = filterByDateRange(evs, '2026-05-01T00:00:00Z', '2026-05-05T00:00:00Z');
  assert.deepEqual(res.map((e) => e.id), [1]);
});
