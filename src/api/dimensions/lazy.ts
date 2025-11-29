import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';
import { DimensionsResponse } from '@/types/data-types/dimensions';
import Cookies from 'js-cookie';
import { PATH_DIMENSIONS } from './path';

const getDimensions = async ({
  page,
  pageSize,
  search,
  facility,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facility: number | number[];
}): Promise<DimensionsResponse> => {
  const companyId = Cookies.get('companyId') ?? '';
  const result: DimensionsResponse = await API.get(
    `${PATH_DIMENSIONS}/${companyId}`,
    { name: search, pageSize, page, facilityIds: facility },
  );
  return result;
};

const useDimensionsLazy = ({
  pageSize = 10,
  search = null,
  facility,
  enabled,
}: {
  pageSize?: number;
  search?: string | null;
  facility: number | number[];
  enabled?: boolean;
}) => {
  return useInfiniteQuery<DimensionsResponse, Error>({
    queryKey: ['dimensions-lazy', search, pageSize, facility],
    queryFn: ({ pageParam = 1 }) =>
      getDimensions({
        page: pageParam as number,
        pageSize,
        search,
        facility,
      }),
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
    enabled,
    placeholderData: keepPreviousData,
  });
};

export { useDimensionsLazy };
