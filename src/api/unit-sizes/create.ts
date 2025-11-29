import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_UNIT_SIZE_CREATE } from './path';
import { UnitSizeValueRequest } from '@/types/data-types/unit-sizes';
import Cookies from 'js-cookie';
interface CreateUnitSizeRequest {
  data: UnitSizeValueRequest;
  facility: number[];
}

const createUnitSizes = async ({
  data,
  facility,
}: CreateUnitSizeRequest): Promise<UnitSizeValueRequest> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: UnitSizeValueRequest = await API.post(
      PATH_UNIT_SIZE_CREATE + '/' + companyId,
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
      'Something went wrong during unit size creation';

    throw new Error(message);
  }
};

const useCreateUnitSizes = (): UseMutationResult<
  UnitSizeValueRequest,
  Error,
  CreateUnitSizeRequest
> => {
  return useMutation({
    mutationKey: [PATH_UNIT_SIZE_CREATE],
    mutationFn: createUnitSizes,
  });
};

export { useCreateUnitSizes };
