export function createLimiter(max) {
  let running = 0;
  async function run(fn) {
    while (running >= max) {
      await new Promise((r) => setTimeout(r, 1));
    }
    await Promise.resolve();
    running++;
    try {
      return await fn();
    } finally {
      running--;
    }
  }
  return { run };
}
