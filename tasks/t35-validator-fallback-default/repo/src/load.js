import { readFileSync } from 'node:fs';

const DEFAULTS = { retries: 3, timeoutMs: 5000 };

export function loadUserConfig(filePath) {
  try {
    const raw = readFileSync(filePath, 'utf8');
    return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULTS };
  }
}
