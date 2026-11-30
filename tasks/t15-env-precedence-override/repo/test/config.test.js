import test from 'node:test';
import assert from 'node:assert/strict';
import { loadConfig } from '../src/config.js';

test('defaults to 8080 when PORT is unset', () => {
  assert.equal(loadConfig({}).port, 8080);
});

test('reads explicit positive PORT', () => {
  assert.equal(loadConfig({ PORT: '3000' }).port, 3000);
});
