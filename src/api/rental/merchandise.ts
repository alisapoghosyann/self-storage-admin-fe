import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { PATH_RENTAL_MERCHANDISE } from './path';
import { IRentalMerchandise } from '@/types/data-types/reservations';

const createRentalMerchandise = async (data: IRentalMerchandise) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result = await API.post(
      `${PATH_RENTAL_MERCHANDISE}/${companyId}`,
      data,
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during rental merchandise creation';
    throw new Error(message);
  }
};

const useCreateRentalMerchandise = () => {
  return useMutation({
    mutationKey: [PATH_RENTAL_MERCHANDISE],
    mutationFn: createRentalMerchandise,
  });
};

export { useCreateRentalMerchandise };
