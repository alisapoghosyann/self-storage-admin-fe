import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_UNIT_CREATE } from './path';
import { UnitValueRequest } from '@/types/data-types/units';
import Cookies from 'js-cookie';

interface CreateUnitRequest {
  data: UnitValueRequest;
  facility: number[];
}

const createUnits = async ({
  data,
  facility,
}: CreateUnitRequest): Promise<UnitValueRequest> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: UnitValueRequest = await API.post(
      `${PATH_UNIT_CREATE}/${companyId}`,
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
      'Something went wrong during unit creation';

    throw new Error(message);
  }
};

const useCreateUnits = (): UseMutationResult<
  UnitValueRequest,
  Error,
  CreateUnitRequest
> => {
  return useMutation({
    mutationKey: [PATH_UNIT_CREATE],
    mutationFn: createUnits,
  });
};

export { useCreateUnits };
