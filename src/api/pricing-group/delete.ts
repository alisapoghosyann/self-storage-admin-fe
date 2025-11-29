import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_PRICING_GROUPS } from './path';

export const deletePricingGroup = async (id: string) => {
  const companyId = Cookies.get('companyId') ?? '';
  const result = await API.delete(PATH_PRICING_GROUPS + `/${companyId}/${id}`);
  return result;
};

export const useDeletePricingGroup = () => {
  return useMutation({
    mutationFn: (id: string) => deletePricingGroup(id),
  });
};
