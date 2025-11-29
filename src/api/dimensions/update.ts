import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_DIMENSIONS } from './path';
import { DimensionData } from '@/types/data-types/dimensions';
import Cookies from 'js-cookie';

interface UpdateDimensionRequest {
  id: string;
  data: DimensionData;
}

const updateDimension = async ({
  id,
  data,
}: UpdateDimensionRequest): Promise<DimensionData> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: DimensionData = await API.patch(
      `${PATH_DIMENSIONS}/${companyId}/${id}`,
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
      'Something went wrong during dimension update';

    throw new Error(message);
  }
};

const useUpdateDimension = (): UseMutationResult<
  DimensionData,
  Error,
  UpdateDimensionRequest
> => {
  return useMutation({
    mutationKey: [PATH_DIMENSIONS],
    mutationFn: updateDimension,
  });
};

export { useUpdateDimension };
