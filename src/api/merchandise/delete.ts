import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_MERCHANDISE } from './path';
import Cookies from 'js-cookie';

export const deleteMerchandise = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(`${PATH_MERCHANDISE}/${companyId}/${id}`);
  return result;
};

export const useDeleteMerchandise = () => {
  return useMutation({
    mutationFn: (id: string) => deleteMerchandise(id),
  });
};
