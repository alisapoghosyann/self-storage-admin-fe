import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PRICING_GROUPS } from './path';
import { PricingValues } from '@/types/data-types/pricing-groups';
import Cookies from 'js-cookie';

const getPricingGroupById = async ({
  id,
}: {
  id?: string;
}): Promise<PricingValues> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: PricingValues = await API.get(
    `${PATH_PRICING_GROUPS}/${companyId}/${id}`,
  );
  return result;
};

const useGetPricingGroups = ({ id }: { id: string }) => {
  return useQuery<PricingValues, Error>({
    queryKey: [PATH_PRICING_GROUPS, id],
    queryFn: () => getPricingGroupById({ id }),
    enabled: !!id,
  });
};

export { useGetPricingGroups };
