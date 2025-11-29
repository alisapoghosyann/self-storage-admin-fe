import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_TEMPLATE } from './path';
import Cookies from 'js-cookie';

export const deleteTemplate = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(`${PATH_TEMPLATE}/${companyId}/${id}`);
  return result;
};

export const useDeleteTemplate = () => {
  return useMutation({
    mutationFn: (id: string) => deleteTemplate(id),
  });
};
