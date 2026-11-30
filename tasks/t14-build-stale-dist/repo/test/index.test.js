import test from 'node:test';
import assert from 'node:assert/strict';
import { trimLines } from '../src/index.js';

test('trimLines trims each line', () => {
  assert.equal(trimLines(' a \n b '), 'a\nb');
});
