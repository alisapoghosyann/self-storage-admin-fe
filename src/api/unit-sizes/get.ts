import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_UNIT_SIZES } from './path';
import { UnitSizeValue } from '@/types/data-types/unit-sizes';
import Cookies from 'js-cookie';

const getUnitSizeById = async ({
  id,
}: {
  id?: string;
}): Promise<UnitSizeValue> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: UnitSizeValue = await API.get(
    `${PATH_UNIT_SIZES}/${companyId}/${id}`,
  );

  return result;
};

const useGetUnitSizes = ({ id }: { id: string }) => {
  return useQuery<UnitSizeValue, Error>({
    queryKey: [PATH_UNIT_SIZES, id],
    queryFn: () => getUnitSizeById({ id }),
    enabled: !!id,
  });
};

export { useGetUnitSizes };
