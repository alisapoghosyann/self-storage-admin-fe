import { useMutation } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { PATH_FEES } from './path';
import { API } from '..';

export const deleteFee = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(`${PATH_FEES}/${companyId}/${id}`);
  return result;
};

export const useDeleteFee = () => {
  return useMutation({
    mutationFn: (id: string) => deleteFee(id),
  });
};
