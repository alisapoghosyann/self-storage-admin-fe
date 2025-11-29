import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_UNIT_FILTERED } from './path';
import Cookies from 'js-cookie';

interface IFindUnits {
  id: string;
  name: string;
}

interface GetUnitsParams {
  pricingGroupId: number | null;
  facilityId: string;
  dimensionId?: number | null;
  filters?: number[];
}

const getUnits = async ({
  pricingGroupId,
  facilityId,
  dimensionId,
  filters,
}: GetUnitsParams): Promise<IFindUnits[]> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.get<IFindUnits[]>(
    `${PATH_UNIT_FILTERED}/${companyId}/${pricingGroupId}`,
    {
      facilityId,
      dimensionId,
      filters,
    },
  );

  return result;
};

const useFindUnits = ({
  pricingGroupId,
  facilityId,
  dimensionId,
  filters,
}: GetUnitsParams) => {
  return useQuery<IFindUnits[], Error>({
    queryKey: [
      PATH_UNIT_FILTERED,
      pricingGroupId,
      facilityId,
      dimensionId,
      filters,
    ],
    queryFn: () =>
      getUnits({
        pricingGroupId,
        facilityId,
        dimensionId,
        filters,
      }),
    enabled: !!pricingGroupId,
  });
};

export { useFindUnits };
