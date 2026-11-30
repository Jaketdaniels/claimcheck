export function createStore({ onWrite } = {}) {
  const data = new Map();
  return {
    get(k) { return data.get(k); },
    set(k, v) {
      if (onWrite) onWrite(k, v);
      data.set(k, v);
    },
  };
}
