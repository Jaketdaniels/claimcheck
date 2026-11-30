export function trimLines(s) {
  return s.split('\n').map((l) => l.trim()).join('\n');
}
