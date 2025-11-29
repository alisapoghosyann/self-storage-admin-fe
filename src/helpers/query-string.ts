type QueryParams = {
  search?: string;
  pageSize?: number;
  page?: number;
  facility: string | string[];
  filters?: string | string[];
  minPrice?: number;
  maxPrice?: number;
  unitSize?: string | string[];
};

export const buildFacilityQuery = (facility: string | string[]): string => {
  const facilityArray = Array.isArray(facility) ? facility : [facility];

  return facilityArray
    .map((f) => `facilityIds=${encodeURIComponent(f)}`)
    .join('&');
};

export const buildFiltersQuery = ({
  filters,
  minPrice,
  maxPrice,
  unitSize,
}: {
  filters?: string | string[];
  minPrice?: number;
  maxPrice?: number;
  unitSize?: string | string[];
}): string => {
  const filtersArray = filters
    ? Array.isArray(filters)
      ? filters
      : [filters]
    : [];
  const unitSizeArray = unitSize
    ? Array.isArray(unitSize)
      ? unitSize
      : [unitSize]
    : [];

  const queryParams: string[] = [];

  if (filtersArray.length) {
    queryParams.push(
      filtersArray.map((f) => `filters=${encodeURIComponent(f)}`).join('&'),
    );
  }

  if (unitSizeArray.length) {
    queryParams.push(
      unitSizeArray.map((u) => `unitSize=${encodeURIComponent(u)}`).join('&'),
    );
  }

  if (minPrice !== undefined) {
    queryParams.push(`minPrice=${minPrice}`);
  }

  if (maxPrice !== undefined) {
    queryParams.push(`maxPrice=${maxPrice}`);
  }

  return queryParams.filter(Boolean).join('&');
};

export const buildQueryString = ({
  search = '',
  pageSize,
  page,
  facility,
  filters,
  minPrice,
  maxPrice,
  unitSize,
}: QueryParams): string => {
  const facilityQuery = buildFacilityQuery(facility);
  const filterQuery = buildFiltersQuery({
    filters,
    minPrice,
    maxPrice,
    unitSize,
  });

  const queryParams: string[] = [facilityQuery, filterQuery];

  if (search !== '') {
    queryParams.push(`name=${search}`);
  }
  if (pageSize !== undefined) {
    queryParams.push(`pageSize=${pageSize}`);
  }

  if (page !== undefined) {
    queryParams.push(`page=${page}`);
  }

  return queryParams.filter(Boolean).join('&');
};

export const buildQueryParams = (params: Record<string, unknown>) => {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => !!value),
  );
};
