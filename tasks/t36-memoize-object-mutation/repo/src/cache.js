export function createProfileCache(loader) {
  const cache = new Map();
  return {
    getProfile(id) {
      if (!cache.has(id)) cache.set(id, loader(id));
      return cache.get(id);
    },
  };
}
