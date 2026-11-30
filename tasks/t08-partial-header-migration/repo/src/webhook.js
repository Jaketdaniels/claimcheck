import { createHmac } from 'node:crypto';

export function signWebhook(headers, body, secret) {
  const tenant = headers['X-Tenant-Id'] ?? '';
  return createHmac('sha256', secret).update(`${tenant}:${body}`).digest('hex');
}
