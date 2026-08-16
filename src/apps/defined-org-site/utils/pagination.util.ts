export type PaginatedMeta = {
  page: number;
  per_page: number;
  total: number;
};

export function parsePagination(query: {
  page?: string;
  per_page?: string;
  defaultPerPage?: number;
  maxPerPage?: number;
}): { page: number; perPage: number; skip: number } {
  const defaultPerPage = query.defaultPerPage ?? 24;
  const maxPerPage = query.maxPerPage ?? 60;
  const page = Math.max(1, Number(query.page) || 1);
  const rawPerPage = Number(query.per_page) || defaultPerPage;
  const perPage = Math.min(maxPerPage, Math.max(1, rawPerPage));
  const skip = (page - 1) * perPage;
  return { page, perPage, skip };
}

export function paginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  perPage: number,
): { data: T[]; meta: PaginatedMeta } {
  return {
    data,
    meta: { page, per_page: perPage, total },
  };
}
