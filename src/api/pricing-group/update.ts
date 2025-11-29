import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_PRICING_GROUPS } from './path';
import { PricingGroup, PricingValues } from '@/types/data-types/pricing-groups';
import Cookies from 'js-cookie';
interface UpdatePricingGroupRequest {
  id: string;
  data: PricingValues;
}

const updatePricingGroup = async ({
  id,
  data,
}: UpdatePricingGroupRequest): Promise<PricingGroup> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: PricingGroup = await API.patch(
      `${PATH_PRICING_GROUPS}/${companyId}/${id}`,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during pricing group update';

    throw new Error(message);
  }
};

const useUpdatePricingGroup = (): UseMutationResult<
  PricingGroup,
  Error,
  UpdatePricingGroupRequest
> => {
  return useMutation({
    mutationKey: [PATH_PRICING_GROUPS],
    mutationFn: updatePricingGroup,
  });
};

export { useUpdatePricingGroup };
