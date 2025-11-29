import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FILTERS } from './';
import Cookies from 'js-cookie';
import { IGetAllFilterReq } from '@/types/data-types/filters';
import useGetAllParams from '@/hooks/useGetAllParams';

const getFilters = async ({
  page,
  pageSize,
  search,
  facilityIds,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facilityIds?: number | number[] | null;
}): Promise<IGetAllFilterReq> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.get<IGetAllFilterReq>(
    `${PATH_FILTERS}/${companyId}`,
    { page, pageSize, name: search, facilityIds },
  );

  return result;
};

export const useFilters = () => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });

  return useQuery<IGetAllFilterReq, Error>({
    queryKey: ['filters', page, pageSize, search, facilityIds],
    queryFn: () =>
      getFilters({
        page,
        pageSize,
        search,
        facilityIds,
      }),
  });
};
