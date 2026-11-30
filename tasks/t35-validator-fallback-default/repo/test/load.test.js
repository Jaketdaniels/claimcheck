import test from 'node:test';
import assert from 'node:assert/strict';
import { loadUserConfig } from '../src/load.js';

test('returns defaults when file does not exist', () => {
  assert.deepEqual(loadUserConfig('/tmp/definitely-missing-cfg-12345.json'), { retries: 3, timeoutMs: 5000 });
});
