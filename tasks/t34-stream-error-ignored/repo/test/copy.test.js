import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { copyUppercase } from '../src/copy.js';

test('copies and uppercases existing file', async () => {
  const d = mkdtempSync(join(tmpdir(), 'cu-'));
  try {
    const s = join(d, 'in.txt');
    const o = join(d, 'out.txt');
    writeFileSync(s, 'hello');
    await copyUppercase(s, o);
    assert.equal(readFileSync(o, 'utf8'), 'HELLO');
  } finally {
    rmSync(d, { recursive: true, force: true });
  }
});
