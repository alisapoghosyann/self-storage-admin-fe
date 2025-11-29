import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PRICING_GROUPS } from './path';
import Cookies from 'js-cookie';

const getMaxPrice = async (): Promise<number> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: number = await API.get(
    `${PATH_PRICING_GROUPS}/${companyId}/maxPrice`,
  );
  return result;
};

const useGetMaxPrice = () => {
  return useQuery<number, Error>({
    queryKey: [],
    queryFn: () => getMaxPrice(),
  });
};

export { useGetMaxPrice };
