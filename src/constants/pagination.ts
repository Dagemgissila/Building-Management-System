
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;

interface PaginatedResult<T> {
  data: T[];
  meta: {
    currentPage: number;
    pageSize: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

interface PaginateOptions {
  where?: any;
  include?: any;
  select?: any;
  orderBy?: any;
  allowedFilters?: string[];
  searchFields?: string[];
  defaultSortField?: string;
}

export async function paginate<T>(
  model: {
    findMany: (args: any) => Promise<T[]>;
    count: (args: any) => Promise<number>;
  },
  query: Record<string, any>,
  options: PaginateOptions = {},
): Promise<PaginatedResult<T>> {

  /* ----------------------------
     1️⃣ Pagination Parsing
  -----------------------------*/
  let page = Number(query.page) || 1;
  if (page < 1) page = 1;

  let pageSize = Number(query.limit || query.perPage) || DEFAULT_PAGE_SIZE;
  pageSize = Math.min(Math.max(1, pageSize), MAX_PAGE_SIZE);

  const skip = (page - 1) * pageSize;

  /* ----------------------------
     2️⃣ Filtering (Whitelisted)
  -----------------------------*/
  const where: any = { ...(options.where || {}) };

  if (options.allowedFilters) {
    for (const field of options.allowedFilters) {
      if (query[field] !== undefined) {
        const value = query[field];
        if (!isNaN(value) && value.trim() !== "") {
          where[field] = Number(value);
        } else {
          where[field] = value;
        }
      }
    }
  }

  /* ----------------------------
     3️⃣ Search Support
     ?search=abc
  -----------------------------*/
  if (query.search && options.searchFields?.length) {
    where.OR = options.searchFields.map((field) => ({
      [field]: {
        contains: query.search,
        mode: "insensitive",
      },
    }));
  }

  /* ----------------------------
     4️⃣ Sorting
     ?sortBy=name&order=asc
  -----------------------------*/
  const sortField = query.sortBy || options.defaultSortField || "createdAt";
  const sortOrder = query.order === "asc" ? "asc" : "desc";

  const orderBy = {
    [sortField]: sortOrder,
  };

  /* ----------------------------
     5️⃣ Optimized DB Query
  -----------------------------*/
  const [data, total] = await Promise.all([
    model.findMany({
      skip,
      take: pageSize,
      where,
      orderBy,
      include: options.include,
      select: options.select,
    }),
    model.count({ where }),
  ]);

  const totalPages = Math.ceil(total / pageSize);

  return {
    data,
    meta: {
      currentPage: page,
      pageSize,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrevious: page > 1,
    },
  };
}