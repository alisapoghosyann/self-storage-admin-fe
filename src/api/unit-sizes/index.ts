import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { UnitSizesResponse } from '@/types/data-types/unit-sizes';
import { PATH_UNIT_SIZES } from './path';
import Cookies from 'js-cookie';
import useGetAllParams from '@/hooks/useGetAllParams';

const getUnitSizes = async ({
  page,
  pageSize,
  search,
  facilityIds,
  isAll,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facilityIds?: number | number[] | null;
  isAll?: boolean;
}): Promise<UnitSizesResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const uri = !isAll ? { name: search, pageSize, page, facilityIds } : {};
  const result: UnitSizesResponse = await API.get(
    `${PATH_UNIT_SIZES}/${companyId}/`,
    uri,
  );
  return result;
};

const useUnitSizes = () => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });

  return useQuery<UnitSizesResponse, Error>({
    queryKey: ['unitSizes', page, pageSize, search, facilityIds],
    queryFn: () =>
      getUnitSizes({
        page,
        pageSize,
        search,
        facilityIds,
        isAll: undefined,
      }),
  });
};

export { useUnitSizes };
