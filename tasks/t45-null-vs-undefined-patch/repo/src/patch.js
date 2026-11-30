export function applyPatch(record, patch) {
  const next = { ...record };
  for (const [k, v] of Object.entries(patch)) {
    if (v) next[k] = v;
  }
  return next;
}
