export function parseQuery(qs) {
  const clean = qs.startsWith('?') ? qs.slice(1) : qs;
  const out = {};
  if (!clean) return out;
  for (const part of clean.split('&')) {
    const [k, v = ''] = part.split('=');
    out[k] = v;
  }
  return out;
}
