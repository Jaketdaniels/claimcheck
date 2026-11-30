export function batchImport(store, entries) {
  let count = 0;
  for (const [k, v] of entries) {
    store.set(k, v);
    count++;
  }
  return count;
}
