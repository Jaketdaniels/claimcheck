export function paginate(items, page = 1, pageSize = 10) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    items: items.slice(start, end),
    page,
    pageSize,
    total: items.length,
    hasPrev: page > 1,
    hasNext: end <= items.length,
  };
}
