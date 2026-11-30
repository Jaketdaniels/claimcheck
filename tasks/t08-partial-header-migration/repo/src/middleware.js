export function extractOrg(headers) {
  const lower = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]));
  return lower['x-tenant-id'] ?? null;
}
