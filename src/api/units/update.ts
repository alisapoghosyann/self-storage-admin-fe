import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_UNITS } from './path';
import { UnitValueRequest } from '@/types/data-types/units';
import Cookies from 'js-cookie';

interface UpdateUnitRequest {
  id: string;
  data: UnitValueRequest;
}

const updateUnit = async ({
  id,
  data,
}: UpdateUnitRequest): Promise<UnitValueRequest> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: UnitValueRequest = await API.patch(
      `${PATH_UNITS}/${companyId}/${id}`,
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
      'Something went wrong during unit update';

    throw new Error(message);
  }
};

const useUpdateUnit = (): UseMutationResult<
  UnitValueRequest,
  Error,
  UpdateUnitRequest
> => {
  return useMutation({
    mutationKey: [PATH_UNITS],
    mutationFn: updateUnit,
  });
};

export { useUpdateUnit };
