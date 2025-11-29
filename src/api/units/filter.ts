import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_UNIT_FILTER } from './path';
import { IgetFiltersParamsResponse } from '@/types/data-types/units';

const getFiltersParams = async ({
  facility,
}: {
  facility: string[];
}): Promise<IgetFiltersParamsResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: IgetFiltersParamsResponse = await API.get(
    `${PATH_UNIT_FILTER}/${companyId}`,
    { facilityIds: facility },
  );
  return result;
};

const useGetFiltersParams = ({ facility }: { facility: string[] }) => {
  return useQuery<IgetFiltersParamsResponse, Error>({
    queryKey: [PATH_UNIT_FILTER, 'filterAndMaxPrice', facility],
    queryFn: () => getFiltersParams({ facility }),
  });
};

export { useGetFiltersParams };
