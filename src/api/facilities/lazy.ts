import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FACILITIES } from './path';
import Cookies from 'js-cookie';
import { FacilitiesResponse } from '@/types/data-types/facilities';

const getFacilities = async ({
  search,
  IsAllData,
}: {
  search?: string;
  IsAllData?: boolean;
}): Promise<FacilitiesResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: FacilitiesResponse = await API.get(
    `${PATH_FACILITIES}/${companyId}/`,
    { name: search, IsAllData },
  );

  return result;
};

const useFacilities = (
  {
    search = '',
    IsAllData = true,
  }: {
    search?: string;
    IsAllData?: boolean;
  },
  shouldFetch?: boolean,
) => {
  return useQuery<FacilitiesResponse, Error>({
    queryKey: ['facilities', search, IsAllData],
    queryFn: () => getFacilities({ search, IsAllData }),
    enabled: shouldFetch,
  });
};

export { useFacilities, getFacilities };
