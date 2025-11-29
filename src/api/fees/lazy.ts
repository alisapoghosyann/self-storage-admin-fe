import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';

import Cookies from 'js-cookie';
import { buildQueryString } from '@/helpers/query-string';
import { PATH_FEES } from './path';
import { FeesResponse } from '@/types/data-types/fees';

const getFees = async ({
  page,
  pageSize,
  search,
  facility,
}: {
  page?: number;
  pageSize?: number;
  search?: string;
  facility: string | string[];
}): Promise<FeesResponse> => {
  const companyId = Cookies.get('companyId') ?? '';
  const query = buildQueryString({ search, pageSize, page, facility });

  const result: FeesResponse = await API.get(
    `${PATH_FEES}/${companyId}/?${query}`,
  );
  return result;
};

const useFeesLazy = ({
  pageSize = 10,
  search = '',
  facility,
}: {
  pageSize?: number;
  search?: string;
  facility: string | string[];
}) => {
  return useInfiniteQuery<FeesResponse, Error>({
    queryKey: ['fees', search, pageSize, facility],
    queryFn: ({ pageParam = 1 }) =>
      getFees({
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

    placeholderData: keepPreviousData,
  });
};

export { useFeesLazy };
