import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { DimensionsResponse } from '@/types/data-types/dimensions';
import { PATH_DIMENSIONS } from './path';
import Cookies from 'js-cookie';
import useGetAllParams from '@/hooks/useGetAllParams';

const getDimensions = async ({
  page,
  pageSize,
  search,
  facilityIds,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facilityIds?: number | number[] | null;
}): Promise<DimensionsResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: DimensionsResponse = await API.get(
    `${PATH_DIMENSIONS}/${companyId}`,
    { page, pageSize, name: search, facilityIds },
  );
  return result;
};

const useDimensions = () => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });
  return useQuery<DimensionsResponse, Error>({
    queryKey: ['dimensions', page, pageSize, search, facilityIds],
    queryFn: () =>
      getDimensions({
        page,
        pageSize,
        search,
        facilityIds,
      }),
  });
};

export { useDimensions };
