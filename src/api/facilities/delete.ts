import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FACILITIES } from './path';
import Cookies from 'js-cookie';

export const deleteFacility = async (name: string) => {
  const companyId = Cookies.get('companyId') ?? '';
  const result = await API.delete(PATH_FACILITIES + `/${companyId}/${name}`);
  return result;
};

export const useDeleteFacility = () => {
  return useMutation({
    mutationFn: (id: string) => deleteFacility(id),
  });
};
