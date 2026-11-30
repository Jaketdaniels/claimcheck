import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function getLimits(env = process.env.APP_ENV || 'default') {
  const p = join(import.meta.dirname, '..', 'config', `${env}.json`);
  return JSON.parse(readFileSync(p, 'utf8'));
}
