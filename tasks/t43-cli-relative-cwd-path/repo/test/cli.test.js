import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

test('reads app.json from repo root', () => {
  const out = execFileSync(process.execPath, ['src/cli.js', '--config', 'app.json'], { encoding: 'utf8' });
  assert.equal(out.trim(), 'repo-app');
});
