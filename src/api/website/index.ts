import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_WEBSITE } from './path';
import Cookies from 'js-cookie';
import { IWebsitesResponse } from '@/types/data-types/website';
import useGetAllParams from '@/hooks/useGetAllParams';

const getWebsites = async ({
  page,
  pageSize,
  search,
  facilityIds,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facilityIds?: number | number[] | null;
}): Promise<IWebsitesResponse> => {
  const companyId = Cookies.get('companyId') ?? '';
  const hasOptions = !!search && !!pageSize && !!page && !!facilityIds;

  const uri = hasOptions ? { pageSize, name: search, facilityIds } : {};
  const result: IWebsitesResponse = await API.get(
    `${PATH_WEBSITE}/${companyId}/`,
    uri,
  );

  return result;
};

const useWebsites = () => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });

  return useQuery<IWebsitesResponse, Error>({
    queryKey: ['websites', page, pageSize, search, facilityIds],
    queryFn: () =>
      getWebsites({
        page,
        pageSize,
        search,
        facilityIds,
      }),
  });
};

export { useWebsites };
