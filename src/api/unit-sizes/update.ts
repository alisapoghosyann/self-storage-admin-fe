import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_UNIT_SIZES } from './path';
import { UnitSizeValueRequest } from '@/types/data-types/unit-sizes';
import Cookies from 'js-cookie';

interface UpdateUnitSizeRequest {
  id: string;
  data: UnitSizeValueRequest;
}

const updateUnitSize = async ({
  id,
  data,
}: UpdateUnitSizeRequest): Promise<UnitSizeValueRequest> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: UnitSizeValueRequest = await API.patch(
      `${PATH_UNIT_SIZES}/${companyId}/${id}`,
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
      'Something went wrong during unit size update';

    throw new Error(message);
  }
};

const useUpdateUnitSize = (): UseMutationResult<
  UnitSizeValueRequest,
  Error,
  UpdateUnitSizeRequest
> => {
  return useMutation({
    mutationKey: [PATH_UNIT_SIZES],
    mutationFn: updateUnitSize,
  });
};

export { useUpdateUnitSize };
