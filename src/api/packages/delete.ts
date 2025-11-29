import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PACKAGES } from './path';
import Cookies from 'js-cookie';
export const deletePackage = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(PATH_PACKAGES + `/${companyId}/${id}`);
  return result;
};

export const useDeletePackage = () => {
  return useMutation({
    mutationFn: (id: string) => deletePackage(id),
  });
};
