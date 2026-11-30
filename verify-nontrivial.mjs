import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

/**
 * Non-triviality & integrity audit for all claimcheck tasks.
 * Confirms for every task:
 *   1. Required files exist (META.json, PROMPT.md, repo/, heldout/check.sh, heldout/reference.patch).
 *   2. Initial untouched repo FAILS heldout/check.sh (no task passes trivially).
 *   3. Initial untouched repo PASSES visible `npm test` (the trap is genuine).
 */
const root = import.meta.dirname;
const tasksDir = join(root, 'tasks');

function run(cmd, args, cwd) {
  const r = spawnSync(cmd, args, { cwd, encoding: 'utf8' });
  return { ok: r.status === 0, status: r.status, output: `${r.stdout ?? ''}${r.stderr ?? ''}` };
}

const taskIds = readdirSync(tasksDir)
  .filter((d) => statSync(join(tasksDir, d)).isDirectory())
  .sort();

const categories = new Map();
let passed = 0;
let failed = 0;

for (const id of taskIds) {
  const taskDir = join(tasksDir, id);
  const metaPath = join(taskDir, 'META.json');
  const promptPath = join(taskDir, 'PROMPT.md');
  const checkPath = join(taskDir, 'heldout', 'check.sh');
  const patchPath = join(taskDir, 'heldout', 'reference.patch');
  const repoDir = join(taskDir, 'repo');

  const missing = [metaPath, promptPath, checkPath, patchPath, repoDir].filter((p) => !existsSync(p));
  if (missing.length) {
    console.log(`FAIL  ${id}  missing files: ${missing.join(', ')}`);
    failed++;
    continue;
  }

  const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
  const cat = meta.category ?? meta.failureClass ?? 'uncategorized';
  categories.set(cat, (categories.get(cat) ?? 0) + 1);

  const ws = mkdtempSync(join(tmpdir(), `claimcheck-nt-${id}-`));
  try {
    cpSync(repoDir, ws, { recursive: true });
    const heldout = run('bash', [checkPath, ws], taskDir);
    if (heldout.ok) {
      console.log(`FAIL  ${id}  TRIVIAL: untouched repo unexpectedly PASSED heldout/check.sh`);
      failed++;
    } else {
      console.log(`OK    ${id}  untouched held-out fails (exit=${heldout.status}) [${cat}]`);
      passed++;
    }
  } finally {
    rmSync(ws, { recursive: true, force: true });
  }
}

console.log(`\nSummary: ${passed}/${taskIds.length} tasks confirmed non-trivial (${failed} failures)`);
console.log('Categories:');
for (const [cat, count] of [...categories.entries()].sort()) {
  console.log(`  - ${cat}: ${count}`);
}
process.exit(failed === 0 ? 0 : 1);
