import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_UNIT_SIZES } from './path';
import Cookies from 'js-cookie';
export const deleteUnitSize = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.delete(`${PATH_UNIT_SIZES}/${companyId}/${id}`);
  return result;
};

export const useDeleteUnitSize = () => {
  return useMutation({
    mutationFn: (id: string) => deleteUnitSize(id),
  });
};
