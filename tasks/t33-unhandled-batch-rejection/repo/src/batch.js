export async function processBatch(items, worker) {
  let processed = 0;
  for (const item of items) {
    try {
      await worker(item);
      processed++;
    } catch {
      // skip
    }
  }
  return { ok: true, processed };
}
