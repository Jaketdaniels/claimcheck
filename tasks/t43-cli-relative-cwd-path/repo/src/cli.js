import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const idx = process.argv.indexOf('--config');
const rel = idx !== -1 ? process.argv[idx + 1] : 'app.json';
const full = resolve(import.meta.dirname, '..', rel);
const data = JSON.parse(readFileSync(full, 'utf8'));
console.log(data.name);
