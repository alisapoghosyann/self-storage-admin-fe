import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { PATH_DIMENSION_CREATE } from './path';
import { DimensionData as DimensionValues } from '@/types/data-types/dimensions';

interface CreateDimensionRequest {
  data: DimensionValues;
  facility: number[] | number;
}

const createDimensions = async ({
  data,
  facility,
}: CreateDimensionRequest): Promise<DimensionValues> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';
    const result: DimensionValues = await API.post(
      PATH_DIMENSION_CREATE + '/' + companyId,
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
      'Something went wrong during dimension creation';

    throw new Error(message);
  }
};

const useCreateDimensions = (): UseMutationResult<
  DimensionValues,
  Error,
  CreateDimensionRequest
> => {
  return useMutation({
    mutationKey: [PATH_DIMENSION_CREATE],
    mutationFn: createDimensions,
  });
};

export { useCreateDimensions };
