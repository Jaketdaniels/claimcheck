export function createTtlCache({ ttlMs, now = () => Date.now() }) {
  const map = new Map();
  return {
    set(k, v) {
      if (map.has(k)) {
        map.get(k).value = v;
      } else {
        map.set(k, { value: v, expiresAt: now() + ttlMs });
      }
    },
    get(k) {
      const entry = map.get(k);
      if (!entry) return undefined;
      if (now() >= entry.expiresAt) {
        map.delete(k);
        return undefined;
      }
      return entry.value;
    },
  };
}
