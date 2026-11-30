export function parseDotenv(text) {
  const out = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.split('#')[0].trim();
    if (!line || !line.includes('=')) continue;
    const [k, v] = line.split('=');
    out[k.trim()] = v.trim().replace(/^["']|["']$/g, '');
  }
  return out;
}
