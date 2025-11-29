import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_TAX } from './path';
import Cookies from 'js-cookie';

const deleteTax = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';
  const result = API.delete(`${PATH_TAX}/${companyId}/${id}`);
  return result;
};

const useDeleteTax = () => {
  return useMutation({
    mutationFn: (id: string) => deleteTax(id),
  });
};

export { useDeleteTax };
