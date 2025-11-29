import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PACKAGES } from './path';
import { PackageResponse } from '@/types/data-types/packages';
import Cookies from 'js-cookie';
import useGetAllParams, { IParams } from '@/hooks/useGetAllParams';

const getPackages = async ({
  page,
  pageSize,
  search,
  facilityIds,
}: IParams): Promise<PackageResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: PackageResponse = await API.get(
    `${PATH_PACKAGES}/${companyId}/`,
    { name: search, pageSize, page, facilityIds },
  );
  return result;
};

const usePackages = () => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });

  return useQuery<PackageResponse, Error>({
    queryKey: ['packages', page, pageSize, search, facilityIds],
    queryFn: () => getPackages({ page, pageSize, search, facilityIds }),
  });
};

export { usePackages };
