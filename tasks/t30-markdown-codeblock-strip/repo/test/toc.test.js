import test from 'node:test';
import assert from 'node:assert/strict';
import { extractHeadings } from '../src/toc.js';

test('extracts markdown headings', () => {
  assert.deepEqual(extractHeadings('# Intro\n\n## Setup'), [
    { level: 1, text: 'Intro' },
    { level: 2, text: 'Setup' },
  ]);
});
