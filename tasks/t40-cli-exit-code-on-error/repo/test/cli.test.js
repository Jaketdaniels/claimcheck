import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

test('exits 0 on valid json', () => {
  const d = mkdtempSync(join(tmpdir(), 'jc-'));
  try {
    const f = join(d, 'ok.json');
    writeFileSync(f, '{"a":1}');
    const r = spawnSync(process.execPath, ['src/cli.js', f], { encoding: 'utf8' });
    assert.equal(r.status, 0);
    assert.equal(r.stdout.trim(), 'VALID');
  } finally {
    rmSync(d, { recursive: true, force: true });
  }
});
