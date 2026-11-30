import test from 'node:test';
import assert from 'node:assert/strict';
import { getLimits } from '../src/limits.js';

test('loads default limits', () => {
  assert.equal(typeof getLimits('default').requestsPerMinute, 'number');
});
