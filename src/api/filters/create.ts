import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_FILTERS } from './';
import { ICreateFilter } from '@/types/data-types/filters';
import Cookies from 'js-cookie';

interface ICreateFilterRequest {
  data: ICreateFilter;
}

const createFilters = async ({
  data,
}: ICreateFilterRequest): Promise<{ message: string }> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';
    const result: { message: string } = await API.post(
      PATH_FILTERS + `/create/${companyId}/`,
      data,
    );

    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during filter creation';

    throw new Error(message);
  }
};

const useCreateFilters = (): UseMutationResult<
  { message: string },
  Error,
  ICreateFilterRequest
> => {
  return useMutation({
    mutationKey: [PATH_FILTERS],
    mutationFn: createFilters,
  });
};

export { useCreateFilters };
