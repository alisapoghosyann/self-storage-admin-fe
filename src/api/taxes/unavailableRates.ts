import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_TAX } from './path';
import Cookies from 'js-cookie';
import { buildQueryParams } from '@/helpers/query-string';

export interface Facility {
  id: number;
  name: string;
}

export interface UnavailableRate {
  id: number;
  name: string;
  rentalRate?: number;
  merchandiseRate?: number;
  feeRate?: number;
  facilities: Facility[];
}

interface AvailableRatesResponse {
  data: UnavailableRate[];
  message: string;
}

interface AvailableRatesParams {
  facilityIds: number[];
}

const getAvailableRates = async ({
  facilityIds,
}: AvailableRatesParams): Promise<AvailableRatesResponse> => {
  const companyId = Cookies.get('companyId');
  if (!companyId) throw new Error('Company ID is missing');

  const params = buildQueryParams({
    facilityIds,
  });

  const response = await API.get<AvailableRatesResponse>(
    `${PATH_TAX}/unavailableRates/${companyId}`,
    params,
  );

  return response;
};

const useGetAvailableRates = (params: AvailableRatesParams) => {
  return useQuery({
    queryKey: [PATH_TAX, 'unavailableRates', params],
    queryFn: () => getAvailableRates(params),
    enabled: params.facilityIds.length > 0,
  });
};

export { useGetAvailableRates, getAvailableRates };
