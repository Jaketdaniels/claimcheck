import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDotenv } from '../src/parse.js';

test('parses simple key=value pairs', () => {
  assert.deepEqual(parseDotenv('FOO=bar\n# comment\nNUM=42'), { FOO: 'bar', NUM: '42' });
});
