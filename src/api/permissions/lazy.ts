import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PERMISSIONS } from './path';
import { FacilitiesResponse } from '@/types/data-types/facilities';

export interface PermissionsResponse {
  data: [string, string][];
  totalPages: number;
  currentPage: number;
}

const getPermissions = async ({
  page,
  pageSize,
  search,
}: {
  page?: number;
  pageSize?: number;
  search?: string;
}): Promise<PermissionsResponse> => {
  const result: PermissionsResponse = await API.get(
    `${PATH_PERMISSIONS}?pageSize=${pageSize}&page=${page}&name=${search}`,
  );
  return result;
};

const usePermissionsLazy = ({
  pageSize = 10,
  search = '',
}: {
  pageSize?: number;
  search?: string;
}) => {
  return useInfiniteQuery<PermissionsResponse | FacilitiesResponse, Error>({
    queryKey: [PATH_PERMISSIONS, search, pageSize],
    queryFn: ({ pageParam = 1 }) =>
      getPermissions({ page: pageParam as number, pageSize, search }),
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

export { usePermissionsLazy };
