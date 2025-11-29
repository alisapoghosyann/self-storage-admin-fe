import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_UNITS } from './path';
import Cookies from 'js-cookie';

export const deleteUnit = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(`${PATH_UNITS}/${companyId}/${id}`);
  return result;
};

export const useDeleteUnit = () => {
  return useMutation({
    mutationFn: (id: string) => deleteUnit(id),
  });
};
