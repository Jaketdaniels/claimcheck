import test from 'node:test';
import assert from 'node:assert/strict';
import { matchGlob } from '../src/glob.js';

test('matches basic wildcard patterns', () => {
  assert.equal(matchGlob('*.js', 'app.js'), true);
  assert.equal(matchGlob('a?.txt', 'ab.txt'), true);
});
