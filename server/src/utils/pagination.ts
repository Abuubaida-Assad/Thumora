import type { IPaginatedResponse } from "../types/index.js";

export interface PaginationOptions {
  page: number;
  limit: number;
  total: number;
}

export function buildPagination({
  page,
  limit,
  total,
}: PaginationOptions): IPaginatedResponse<unknown>["pagination"] {
  const pages = Math.ceil(total / limit);
  return {
    page,
    limit,
    total,
    pages,
    hasNext: page < pages,
    hasPrev: page > 1,
  };
}
