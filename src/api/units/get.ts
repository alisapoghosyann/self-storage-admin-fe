import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_UNITS } from './path';
import { UnitData } from '@/types/data-types/units';
import Cookies from 'js-cookie';

const getUnitById = async ({ id }: { id?: string }): Promise<UnitData[]> => {
  const companyId = Cookies.get('companyId') ?? '';
  const result: UnitData[] = await API.get(`${PATH_UNITS}/${companyId}/${id}`);

  return result;
};

const useGetUnit = ({ id }: { id: string }) => {
  return useQuery<UnitData[], Error>({
    queryKey: [PATH_UNITS, id],
    queryFn: () => getUnitById({ id }),
    enabled: !!id,
  });
};

export { useGetUnit, getUnitById };
