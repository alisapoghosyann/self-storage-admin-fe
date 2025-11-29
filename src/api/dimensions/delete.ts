import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_DIMENSIONS } from './path';
import Cookies from 'js-cookie';

export const deleteDimension = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(`${PATH_DIMENSIONS}/${companyId}/${id}`);
  return result;
};

export const useDeleteDimension = () => {
  return useMutation({
    mutationFn: (id: string) => deleteDimension(id),
  });
};
