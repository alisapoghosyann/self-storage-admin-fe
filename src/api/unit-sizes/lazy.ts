import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';
import { PATH_UNIT_SIZES } from './path';
import { UnitSizesResponse } from '@/types/data-types/unit-sizes';
import Cookies from 'js-cookie';
import { buildQueryString } from '@/helpers/query-string';

const getUnitSizes = async ({
  page,
  pageSize,
  search,
  facility,
}: {
  page?: number;
  pageSize?: number;
  search?: string;
  facility: string | string[];
}): Promise<UnitSizesResponse> => {
  const companyId = Cookies.get('companyId') ?? '';
  const query = buildQueryString({ search, pageSize, page, facility });

  const result: UnitSizesResponse = await API.get(
    `${PATH_UNIT_SIZES}/${companyId}/?${query}`,
  );
  return result;
};

const useUnitSizesLazy = ({
  pageSize = 10,
  search = '',
  facility,
}: {
  pageSize?: number;
  search?: string;
  facility: string | string[];
}) => {
  return useInfiniteQuery<UnitSizesResponse, Error>({
    queryKey: ['unitSizes', search, pageSize, facility],
    queryFn: ({ pageParam = 1 }) =>
      getUnitSizes({ page: pageParam as number, pageSize, search, facility }),
    getNextPageParam: (lastPage) => {
      return lastPage.currentPage < lastPage.totalPages &&
        lastPage.data.length > 0
        ? lastPage.currentPage + 1
        : undefined;
    },
    initialPageParam: 1,
    getPreviousPageParam: (firstPage) => {
      return firstPage.currentPage > 1 ? firstPage.currentPage - 1 : undefined;
    },

    placeholderData: keepPreviousData,
  });
};

export { useUnitSizesLazy };
