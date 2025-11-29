import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FACILITIES } from './path';
import { FacilityResponse } from '@/types/data-types/facilities';
import Cookies from 'js-cookie';

export const getImage = async (fileName: string) => {
  const res: { base64: string } = await API.get(
    `/file/base64/name?name=${fileName}`,
  );
  return res.base64;
};

const getFacility = async (facilityId: string): Promise<FacilityResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: FacilityResponse = await API.get(
    `${PATH_FACILITIES}/${companyId}/${facilityId}`,
  );
  return result;
};
const useOneFacility = ({ facilityId }: { facilityId: string }) => {
  return useQuery<FacilityResponse, Error>({
    queryKey: ['facility', facilityId],
    queryFn: async () => await getFacility(facilityId),
    enabled: !!facilityId,
  });
};

export { useOneFacility };
