import { AuthError } from './errors.js';

export function verifyRefreshToken(token) {
  if (!token || !token.startsWith('rt_')) throw new AuthError('ERR_AUTH', 'Invalid refresh token');
  return { ok: true };
}
