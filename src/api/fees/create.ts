import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FEE_CREATE } from './path';
import { FeeData, FeePayload } from '@/types/data-types/fees';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

interface createFeesRequest {
  data: FeePayload;
  facility: number[];
}

export const createFee = async ({
  data,
  facility,
}: createFeesRequest): Promise<FeeData> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';
    const params = {
      facilityIds: facility,
    };
    const result: FeeData = await API.post(
      `${PATH_FEE_CREATE}/${companyId}`,
      data,
      {
        params,
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during fee creation';
    throw new Error(message);
  }
};

export const useFeeCreate = () => {
  return useMutation({
    mutationKey: [PATH_FEE_CREATE],
    mutationFn: createFee,
  });
};
