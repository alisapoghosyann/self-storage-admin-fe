import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';
import { PATH_UNITS } from './path';
import { UnitResponse } from '@/types/data-types/units';
import Cookies from 'js-cookie';
import useGetAllParams, { IParams } from '@/hooks/useGetAllParams';

const getUnits = async ({
  page,
  pageSize,
  search,
  facilityIds,
  dimensionId,
}: IParams & { dimensionId: number | null }): Promise<UnitResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: UnitResponse = await API.get(`${PATH_UNITS}/${companyId}/`, {
    search,
    pageSize,
    page,
    facilityIds,
    dimensionId,
  });

  return result;
};

const useUnitsLazy = ({
  facility = null,
  dimensionId = null,
}: {
  facility?: number | null;
  dimensionId?: number | null;
}) => {
  const { pageSize, search, page, facilityIds } = useGetAllParams({
    getFacilities: true,
  });

  return useInfiniteQuery<UnitResponse, Error>({
    queryKey: ['units', search, pageSize, facilityIds, dimensionId, facility],
    queryFn: () =>
      getUnits({
        page,
        pageSize,
        search,
        facilityIds: facility ? [facility] : facilityIds,
        dimensionId,
      }),
    getNextPageParam: (lastPage) => {
      return lastPage.currentPage < lastPage.totalPages &&
        lastPage.data.length > 0
        ? lastPage.currentPage + 1
        : undefined;
    },
    initialPageParam: 1,
    getPreviousPageParam: (firstPage) => {
      return firstPage.currentPage > 1 ? firstPage.currentPage - 1 : undefined;
    },

    placeholderData: keepPreviousData,
  });
};

export { useUnitsLazy };
