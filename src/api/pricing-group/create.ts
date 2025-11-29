import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';

import { PATH_PRICING_GROUPS } from './path';
import { PricingGroup } from '@/types/data-types/pricing';
import { PricingValues } from '@/types/data-types/pricing-groups';
interface FormValues extends PricingValues {
  facilityIds?: number[];
}
interface CreatePricingGroupRequest {
  data: FormValues;
  facility: number[];
}
import Cookies from 'js-cookie';

const createPricingGroup = async ({
  data,
  facility,
}: {
  data: PricingValues;
  facility: number[];
}): Promise<PricingGroup> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: PricingGroup = await API.post(
      PATH_PRICING_GROUPS + `/create/${companyId}`,
      data,
      {
        params: {
          facilityIds: facility,
        },
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during pricing group creation';

    throw new Error(message);
  }
};

const useCreatePricingGroup = (): UseMutationResult<
  PricingGroup,
  Error,
  CreatePricingGroupRequest
> => {
  return useMutation({
    mutationKey: [PATH_PRICING_GROUPS],
    mutationFn: createPricingGroup,
  });
};

export { useCreatePricingGroup };
