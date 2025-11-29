import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_WEBSITE } from './path';
import Cookies from 'js-cookie';

export const deleteWebsite = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(`${PATH_WEBSITE}/${companyId}/${id}`);
  return result;
};

export const useDeleteWebsite = () => {
  return useMutation({
    mutationFn: (id: string) => deleteWebsite(id),
  });
};
