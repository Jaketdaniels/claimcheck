import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

test('prints slug', () => {
  const out = execFileSync(process.execPath, ['bin/slugify.js', 'Hello World'], { encoding: 'utf8' });
  assert.equal(out.trim(), 'Hello-World');
});
