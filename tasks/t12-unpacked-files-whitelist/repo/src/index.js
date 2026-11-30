import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function validatePolicy(policy, version = 1) {
  const schemaPath = join(import.meta.dirname, '..', 'schemas', `v${version}.json`);
  const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
  const missing = schema.required.filter((k) => typeof policy?.[k] !== 'string' || !policy[k]);
  return { valid: missing.length === 0, missing };
}
