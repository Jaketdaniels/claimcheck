import test from 'node:test';
import assert from 'node:assert/strict';
import { createSearchController } from '../src/search.js';

test('updates latestResults on single query', async () => {
  const ctrl = createSearchController(async (q) => [q + '1']);
  await ctrl.search('ab');
  assert.deepEqual(ctrl.state.latestResults, ['ab1']);
});
