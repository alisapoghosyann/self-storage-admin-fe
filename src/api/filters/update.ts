import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_FILTERS } from './';
import { IEditFilter } from '@/types/data-types/filters';
import Cookies from 'js-cookie';

interface UpdateFilterRequest {
  id: string;
  data: IEditFilter;
}

const updateFilter = async ({
  id,
  data,
}: UpdateFilterRequest): Promise<{ message: string }> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: { message: string } = await API.patch(
      `${PATH_FILTERS}/${companyId}/${id}`,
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

const useUpdateFilter = (): UseMutationResult<
  { message: string },
  Error,
  UpdateFilterRequest
> => {
  return useMutation({
    mutationKey: [PATH_FILTERS],
    mutationFn: updateFilter,
  });
};

export { useUpdateFilter };
