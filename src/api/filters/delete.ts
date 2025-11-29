import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FILTERS } from './';
import Cookies from 'js-cookie';

export const deleteFilter = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(`${PATH_FILTERS}/${companyId}/${id}`);
  return result;
};

export const useDeleteFilter = () => {
  return useMutation({
    mutationFn: (id: string) => deleteFilter(id),
  });
};
