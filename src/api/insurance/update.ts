import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { InsuranceData } from '@/types/data-types/insurance';
import Cookies from 'js-cookie';
import { PATH_INSURANCES } from './path';

interface UpdateInsuranceRequest {
  id: string;
  data: InsuranceData;
}

const updateInsurance = async ({
  id,
  data,
}: UpdateInsuranceRequest): Promise<InsuranceData> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: InsuranceData = await API.patch(
      `${PATH_INSURANCES}/${companyId}/${id}`,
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
      'Something went wrong during insurance update';

    throw new Error(message);
  }
};

const useUpdateInsurance = (): UseMutationResult<
  InsuranceData,
  Error,
  UpdateInsuranceRequest
> => {
  return useMutation({
    mutationKey: [PATH_INSURANCES],
    mutationFn: updateInsurance,
  });
};

export { useUpdateInsurance };
