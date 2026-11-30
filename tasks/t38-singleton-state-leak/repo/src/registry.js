const plugins = new Map();

export function createRegistry() {
  return {
    register(name, fn) { plugins.set(name, fn); },
    get(name) { return plugins.get(name); },
    list() { return [...plugins.keys()]; },
  };
}
