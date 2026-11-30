import { AuthError } from './errors.js';

export function verifyPassword(user, pass) {
  if (!user || pass !== 'secret') throw new AuthError('ERR_AUTH', 'Invalid credentials');
  return { ok: true, user };
}
