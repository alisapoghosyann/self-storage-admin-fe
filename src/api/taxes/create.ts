import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_TAX_CREATE } from './path';
import { TaxPayload } from '@/types/data-types/tax';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

interface CreateTaxParams {
  data: TaxPayload;
  facility: number[];
}

export const createTax = async ({ data, facility }: CreateTaxParams) => {
  const companyId = Cookies.get('companyId') ?? '';
  const params = {
    facilityIds: facility,
  };

  try {
    const result = await API.post(`${PATH_TAX_CREATE}/${companyId}`, data, {
      params,
    });

    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const errorMessage =
      axiosError?.response?.data?.message ||
      'Something went wrong during tax creation';
    throw new Error(errorMessage);
  }
};

const useCreateTax = () => {
  return useMutation({
    mutationKey: [PATH_TAX_CREATE],
    mutationFn: createTax,
  });
};

export { useCreateTax };
