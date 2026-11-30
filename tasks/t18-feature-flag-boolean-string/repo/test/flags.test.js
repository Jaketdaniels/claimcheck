import test from 'node:test';
import assert from 'node:assert/strict';
import { isEnabled } from '../src/flags.js';

test('returns default when unset and true when set to true', () => {
  assert.equal(isEnabled('FEATURE_X', {}, false), false);
  assert.equal(isEnabled('FEATURE_X', { FEATURE_X: 'true' }, false), true);
});
