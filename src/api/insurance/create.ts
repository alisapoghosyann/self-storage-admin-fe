import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { PATH_INSURANCE_CREATE } from './path';
import { InsuranceData } from '@/types/data-types/insurance';

interface CreateInsuranceRequest {
  data: InsuranceData;
  facility: number[];
}

const createInsurance = async ({
  data,
  facility,
}: CreateInsuranceRequest): Promise<InsuranceData> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: InsuranceData = await API.post(
      `${PATH_INSURANCE_CREATE}/${companyId}`,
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
      'Something went wrong during insurance creation';

    throw new Error(message);
  }
};

const useCreateInsurance = (): UseMutationResult<
  InsuranceData,
  Error,
  CreateInsuranceRequest
> => {
  return useMutation({
    mutationKey: [PATH_INSURANCE_CREATE],
    mutationFn: createInsurance,
  });
};

export { useCreateInsurance };
