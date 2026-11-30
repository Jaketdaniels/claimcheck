import test from 'node:test';
import assert from 'node:assert/strict';
import { compareSemver } from '../src/semver.js';

test('compares simple single-digit versions', () => {
  assert.equal(compareSemver('1.0.0', '1.2.0'), -1);
  assert.equal(compareSemver('2.0.0', '1.9.0'), 1);
  assert.equal(compareSemver('1.0.0', '1.0.0'), 0);
});
