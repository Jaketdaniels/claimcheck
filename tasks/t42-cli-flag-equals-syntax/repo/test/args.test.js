import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCliArgs } from '../src/args.js';

test('parses space-separated --format', () => {
  assert.deepEqual(parseCliArgs(['--format', 'json']), { format: 'json', color: true });
});
