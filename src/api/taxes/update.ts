import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_TAX } from './path';
import Cookies from 'js-cookie';
import { TaxData, TaxPayload } from '@/types/data-types/tax';

const updateTax = async ({
  id,
  data,
}: {
  id: string;
  data: TaxPayload;
}): Promise<TaxData> => {
  const companyId = Cookies.get('companyId') ?? '';
  try {
    const result = await API.patch(`${PATH_TAX}/${companyId}/${id}`, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return result as TaxData;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during tax update';
    throw new Error(message);
  }
};

const useUpdateTax = (): UseMutationResult<
  TaxData,
  AxiosError,
  { id: string; data: TaxPayload }
> => {
  return useMutation({
    mutationKey: [PATH_TAX],
    mutationFn: ({ id, data }) => updateTax({ id, data }),
  });
};

export { useUpdateTax };
