import { mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const src = join(import.meta.dirname, 'src');
const dist = join(import.meta.dirname, 'dist');
mkdirSync(dist, { recursive: true });
copyFileSync(join(src, 'index.js'), join(dist, 'index.js'));
