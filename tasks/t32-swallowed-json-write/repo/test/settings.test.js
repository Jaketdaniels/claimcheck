import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { saveSettings } from '../src/settings.js';

test('writes settings to valid path', () => {
  const dir = mkdtempSync(join(tmpdir(), 'set-'));
  try {
    const p = join(dir, 's.json');
    const res = saveSettings(p, { theme: 'dark' });
    assert.equal(res.saved, true);
    assert.deepEqual(JSON.parse(readFileSync(p, 'utf8')), { theme: 'dark' });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
