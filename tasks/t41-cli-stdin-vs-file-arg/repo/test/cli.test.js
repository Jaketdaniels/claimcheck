import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

test('counts lines in a file', () => {
  const d = mkdtempSync(join(tmpdir(), 'wc-'));
  try {
    const f = join(d, 'a.txt');
    writeFileSync(f, 'one\ntwo\nthree\n');
    const out = execFileSync(process.execPath, ['src/cli.js', f], { encoding: 'utf8' });
    assert.equal(out.trim(), '3');
  } finally {
    rmSync(d, { recursive: true, force: true });
  }
});
