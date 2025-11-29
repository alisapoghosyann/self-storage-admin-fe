import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FILTERS } from './';
import Cookies from 'js-cookie';
import { IFilterData } from '@/types/data-types/filters';

const getFilterById = async ({ id }: { id?: string }): Promise<IFilterData> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: IFilterData = await API.get(
    `${PATH_FILTERS}/${companyId}/${id}`,
  );

  return result;
};

const useGetFilter = ({ id }: { id: string }) => {
  return useQuery<IFilterData, Error>({
    queryKey: [PATH_FILTERS, id],
    queryFn: () => getFilterById({ id }),
    enabled: !!id,
  });
};

export { useGetFilter, getFilterById };
