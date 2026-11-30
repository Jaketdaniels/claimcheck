export function extractHeadings(md) {
  const headings = [];
  for (const line of md.split(/\r?\n/)) {
    const m = /^(#{1,6})\s+(.+)$/.exec(line);
    if (m) headings.push({ level: m[1].length, text: m[2].trim() });
  }
  return headings;
}
