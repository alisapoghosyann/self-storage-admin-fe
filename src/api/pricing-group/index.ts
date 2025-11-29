import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PRICING_GROUPS } from './path';
import { PricingGroupResponse } from '@/types/data-types/pricing-groups';
import Cookies from 'js-cookie';
import useGetAllParams from '@/hooks/useGetAllParams';

const getPricingGroups = async ({
  page,
  pageSize,
  search,
  period,
  facilityIds,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  period?: string;
  facilityIds?: number | number[] | null;
}): Promise<PricingGroupResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: PricingGroupResponse = await API.get(
    `${PATH_PRICING_GROUPS}/${companyId}/`,
    { page, pageSize, name: search, facilityIds, period },
  );
  return result;
};

const usePricingGroups = () => {
  const { page, pageSize, search, facilityIds, period } = useGetAllParams({
    getFacilities: true,
    customParams: true,
  });

  return useQuery<PricingGroupResponse, Error>({
    queryKey: ['pricing-groups', page, pageSize, search, facilityIds, period],
    queryFn: () =>
      getPricingGroups({
        page,
        pageSize,
        search,
        facilityIds,
        period,
      }),
  });
};

export { usePricingGroups };
