import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PRICING_GROUPS } from './path';
import { PricingGroupResponse } from '@/types/data-types/pricing-groups';
import Cookies from 'js-cookie';
import { buildQueryString } from '@/helpers/query-string';

const getPricingGroups = async ({
  page,
  pageSize,
  search,
  facility,
}: {
  page?: number;
  pageSize?: number;
  search?: string;
  facility: string | string[];
}): Promise<PricingGroupResponse> => {
  const companyId = Cookies.get('companyId') ?? '';
  const query = buildQueryString({ search, pageSize, page, facility });

  const result: PricingGroupResponse = await API.get(
    `${PATH_PRICING_GROUPS}/${companyId}/?${query}`,
  );
  return result;
};

const usePricingGroupsLazy = ({
  pageSize = 10,
  search = '',
  facility,
  enabled,
}: {
  pageSize?: number;
  search?: string;
  enabled?: boolean;
  facility: string | string[];
}) => {
  return useInfiniteQuery<PricingGroupResponse, Error>({
    queryKey: ['pricingGroups', search, pageSize, facility],
    queryFn: ({ pageParam = 1 }) =>
      getPricingGroups({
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

export { usePricingGroupsLazy };
