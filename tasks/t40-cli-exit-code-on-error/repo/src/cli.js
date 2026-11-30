import { readFileSync } from 'node:fs';

const file = process.argv[2];
try {
  JSON.parse(readFileSync(file, 'utf8'));
  console.log('VALID');
} catch (err) {
  console.error('INVALID:', err.message);
}
