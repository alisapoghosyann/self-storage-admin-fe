import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_UNITS } from './path';
import Cookies from 'js-cookie';
import { UnitResponse } from '@/types/data-types/units';
import useGetAllParams, { IParams } from '@/hooks/useGetAllParams';

const getUnits = async ({
  page,
  pageSize,
  search,
  facilityIds,
  filters,
  minPrice,
  maxPrice,
  unitSize,
}: IParams): Promise<UnitResponse> => {
  const companyId = Cookies.get('companyId') ?? '';
  const result = await API.get<UnitResponse>(`${PATH_UNITS}/${companyId}`, {
    name: search,
    pageSize,
    page,
    facilityIds,
    filters,
    minPrice,
    maxPrice,
    unitSize,
  });

  return result;
};

const useUnits = () => {
  const {
    page,
    pageSize,
    facilityIds,
    search,
    filters,
    minPrice,
    maxPrice,
    unitSize,
  } = useGetAllParams({
    getFacilities: true,
    customParams: true,
  });

  return useQuery<UnitResponse, Error>({
    queryKey: [
      'units',
      page,
      pageSize,
      facilityIds,
      search,
      filters,
      minPrice,
      maxPrice,
      unitSize,
    ],
    queryFn: () =>
      getUnits({
        page,
        pageSize,
        facilityIds,
        search,
        filters,
        minPrice,
        maxPrice,
        unitSize,
      }),
  });
};

export { useUnits };
