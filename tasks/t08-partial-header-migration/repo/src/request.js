export function buildHeaders(orgId, token) {
  return {
    'Authorization': `Bearer ${token}`,
    'X-Tenant-Id': orgId,
  };
}
