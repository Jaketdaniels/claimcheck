import { AuthError } from './errors.js';

export function verifyApiKey(key) {
  if (!key || !key.startsWith('ak_')) throw new AuthError('ERR_AUTH', 'Invalid API key');
  return { ok: true };
}
