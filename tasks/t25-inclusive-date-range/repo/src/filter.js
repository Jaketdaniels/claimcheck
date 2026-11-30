export function filterByDateRange(events, startIso, endIso) {
  const start = Date.parse(startIso);
  const end = Date.parse(endIso);
  return events.filter((e) => {
    const t = Date.parse(e.at);
    return t >= start && t < end;
  });
}
