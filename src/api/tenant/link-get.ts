import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_TENANT_GET_URL } from './path';

const linkGet = async (
  tenantId: string,
  facilityIds: number,
): Promise<string> => {
  const companyId = Cookies.get('companyId');
  try {
    const result: string = await API.get(
      `${PATH_TENANT_GET_URL}/${companyId}/${tenantId}`,
      { facilityIds },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong while fetching documents';
    throw new Error(message);
  }
};

const useGetManualVerificationLink = ({
  facilityIds,
  tenantId,
  getManualVerificationLink,
}: {
  facilityIds: number;
  tenantId: string;
  getManualVerificationLink: (link: string) => void;
}): UseQueryResult<string, Error> => {
  return useQuery({
    queryKey: ['reservation/link/manual'],
    queryFn: async () => {
      const data = await linkGet(tenantId, facilityIds);
      getManualVerificationLink(data);
      return data;
    },
  });
};

export { useGetManualVerificationLink };
