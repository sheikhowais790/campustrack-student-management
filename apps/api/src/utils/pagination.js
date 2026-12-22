export function parsePagination(query = {}) {
  const rawPage = Number.parseInt(query.page ?? '1', 10);
  const rawLimit = Number.parseInt(query.limit ?? '10', 10);
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const limit = Number.isInteger(rawLimit) ? Math.min(Math.max(rawLimit, 1), 100) : 10;
  return { page, limit, skip: (page - 1) * limit };
}

export function toPage(items, total, page, limit) {
  return { items, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
}
