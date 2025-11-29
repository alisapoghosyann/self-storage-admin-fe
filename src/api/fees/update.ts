import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_FEES } from './path';
import Cookies from 'js-cookie';
import { FeeData, FeePayload } from '@/types/data-types/fees';

interface UpdateFeeRequest {
  id: string;
  data: FeePayload;
}

const updateFee = async ({ id, data }: UpdateFeeRequest): Promise<FeeData> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: FeeData = await API.patch(
      `${PATH_FEES}/${companyId}/${id}`,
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
      'Something went wrong during fee update';

    throw new Error(message);
  }
};

const useUpdateFee = (): UseMutationResult<
  FeeData,
  Error,
  UpdateFeeRequest
> => {
  return useMutation({
    mutationKey: [PATH_FEES],
    mutationFn: updateFee,
  });
};

export { useUpdateFee };
