import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { PATH_INSURANCES } from './path';
import { InsuranceResponse } from '@/types/data-types/insurance';
import useGetAllParams, { IParams } from '@/hooks/useGetAllParams';
import { API } from '..';

const getInsurances = async ({
  page,
  pageSize,
  search,
  facilityIds,
}: IParams): Promise<InsuranceResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: InsuranceResponse = await API.get(
    `${PATH_INSURANCES}/${companyId}/`,
    { page, pageSize, name: search, facilityIds },
  );

  return result;
};

const useInsurances = () => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });

  return useQuery<InsuranceResponse, Error>({
    queryKey: ['insurances', page, pageSize, search, facilityIds],
    queryFn: () => getInsurances({ page, pageSize, search, facilityIds }),
  });
};

export { useInsurances };
