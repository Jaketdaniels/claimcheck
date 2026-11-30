export function isEnabled(name, env = process.env, defaultValue = false) {
  const raw = env[name];
  if (raw === undefined) return defaultValue;
  return Boolean(raw);
}
