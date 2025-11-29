import { useMutation } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { API } from '..';
import { PATH_RENTAL_INSURANCE } from './path';
import { IRentalInsurance } from '@/types/data-types/rental';

const selectRentalInsurance = async (data: IRentalInsurance) => {
  const companyId = Cookies.get('companyId');

  API.post(`${PATH_RENTAL_INSURANCE}/${companyId}`, data);
};

const useSelectRentalInsurance = () => {
  return useMutation({
    mutationKey: ['rental-insurance'],
    mutationFn: (data: IRentalInsurance) => selectRentalInsurance(data),
  });
};

export { useSelectRentalInsurance };
