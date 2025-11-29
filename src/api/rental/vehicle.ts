import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { PATH_RENTAL_VEHICLE } from './path';
import { IStoredItemsDetails } from '@/types/data-types/reservations';

const createRentalVehicle = async (data: IStoredItemsDetails) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result = await API.post(`${PATH_RENTAL_VEHICLE}/${companyId}`, data);
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during vehicle creation';
    throw new Error(message);
  }
};

const useCreateRentalVehicle = () => {
  return useMutation({
    mutationKey: [PATH_RENTAL_VEHICLE],
    mutationFn: createRentalVehicle,
  });
};

export { useCreateRentalVehicle };
