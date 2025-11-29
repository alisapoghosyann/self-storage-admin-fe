import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { buildQueryString } from '@/helpers/query-string';
import { PATH_FILTERS } from './';
import { ISearchQuery } from '@/types/data-types/query';
import { IGetAllFilterReq } from '@/types/data-types/filters';

const getFilters = async ({
  page,
  pageSize,
  search,
  facility,
}: ISearchQuery): Promise<IGetAllFilterReq> => {
  const companyId = Cookies.get('companyId') ?? '';
  const query = buildQueryString({ search, pageSize, page, facility });

  const result: IGetAllFilterReq = await API.get(
    `${PATH_FILTERS}/${companyId}/?${query}`,
  );
  return result;
};

const useFiltersLazy = ({
  page,
  pageSize = 10,
  search = '',
  facility,
  enabled,
}: ISearchQuery) => {
  return useInfiniteQuery<IGetAllFilterReq, Error>({
    queryKey: ['filters', page, search, pageSize, facility],
    queryFn: ({ pageParam = 1 }) =>
      getFilters({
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
    enabled,
  });
};

export { useFiltersLazy };
