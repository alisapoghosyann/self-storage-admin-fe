import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FACILITIES } from './path';
import {
  FacilitiesResponse,
  FacilitiesResponseData,
} from '@/types/data-types/facilities';
import Cookies from 'js-cookie';
import { IParams } from '@/hooks/useGetAllParams';

const getFacilities = async ({
  page,
  pageSize,
  search,
  IsAllData,
}: IParams & { IsAllData: boolean }): Promise<
  FacilitiesResponseData | FacilitiesResponse
> => {
  const companyId = Cookies.get('companyId') ?? '';
  const result: FacilitiesResponseData | FacilitiesResponse = await API.get(
    `${PATH_FACILITIES}/${companyId}/`,
    {
      name: search,
      pageSize,
      page,
      IsAllData,
    },
  );
  return result;
};

const useFetchTableFacilities = ({
  page,
  pageSize,
  search,
  IsAllData,
}: IParams & { IsAllData: boolean }) => {
  return useQuery<FacilitiesResponseData | FacilitiesResponse, Error>({
    queryKey: ['facilitiesAll', page, pageSize, search, IsAllData],
    queryFn: () => getFacilities({ page, pageSize, search, IsAllData }),
  });
};

export { useFetchTableFacilities };
