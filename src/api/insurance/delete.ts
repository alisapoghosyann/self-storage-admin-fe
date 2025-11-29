import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_INSURANCES } from './path';
import Cookies from 'js-cookie';

export const deleteInsurance = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(`${PATH_INSURANCES}/${companyId}/${id}`);
  return result;
};

export const useDeleteInsurance = () => {
  return useMutation({
    mutationFn: (id: string) => deleteInsurance(id),
  });
};
