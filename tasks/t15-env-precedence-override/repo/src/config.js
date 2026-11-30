export function loadConfig(env = process.env) {
  const port = Number(env.PORT) || 8080;
  const host = env.HOST || '127.0.0.1';
  return { host, port };
}
