import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_USER } from './path';
import Cookies from 'js-cookie';

export const deleteUser = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(PATH_USER + `/company/${id}/${companyId}`);
  return result;
};

export const useDeleteUser = () => {
  return useMutation({
    mutationFn: (id: string) => deleteUser(id),
  });
};
