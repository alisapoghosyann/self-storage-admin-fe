import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_TAX } from './path';
import Cookies from 'js-cookie';
import { TaxData } from '@/types/data-types/tax';

const getTaxById = async ({ id }: { id: string }): Promise<TaxData> => {
  const companyId = Cookies.get('companyId');
  return await API.get(`${PATH_TAX}/${companyId}/${id}`);
};

const useGetTax = ({ id }: { id: string }) => {
  return useQuery({
    queryKey: [PATH_TAX, id],
    queryFn: () => getTaxById({ id }),
    enabled: !!id,
  });
};

export { useGetTax };
