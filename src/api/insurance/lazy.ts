import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';
import { InsuranceResponse } from '@/types/data-types/insurance';
import Cookies from 'js-cookie';
import { PATH_INSURANCES } from './path';

const getInsurances = async ({
  page,
  pageSize,
  facility,
  isOnlyNames,
}: {
  page?: number;
  pageSize?: number;
  facility: string | string[];
  isOnlyNames: boolean;
}): Promise<InsuranceResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: InsuranceResponse = await API.get(
    `${PATH_INSURANCES}/${companyId}/`,
    { pageSize, page, facilityIds: facility, isOnlyNames },
  );
  return result;
};

const useInsurancesLazy = ({
  pageSize = 10,
  facility,
  isOnlyNames,
}: {
  pageSize?: number;
  facility: string | string[];
  isOnlyNames: boolean;
}) => {
  return useInfiniteQuery<InsuranceResponse, Error>({
    queryKey: ['insurances', pageSize, facility],
    queryFn: ({ pageParam = 1 }) =>
      getInsurances({
        page: pageParam as number,
        pageSize,
        facility,
        isOnlyNames,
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

export { useInsurancesLazy };
