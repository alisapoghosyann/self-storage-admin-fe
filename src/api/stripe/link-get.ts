import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_STRIPE_CREATE_VERIFICATION } from './path';

interface IUrlResponse {
  verificationUrl: string;
}

const linkGet = async (tenantId: string): Promise<IUrlResponse> => {
  const companyId = Cookies.get('companyId');
  try {
    const result: IUrlResponse = await API.post(
      `${PATH_STRIPE_CREATE_VERIFICATION}/${tenantId}/${companyId}`,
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

const useGetAutomatedVerificationLink = ({
  tenantId,
  getAutomatedVerificationLink,
}: {
  tenantId: string;
  getAutomatedVerificationLink: (link: string) => void;
}): UseQueryResult<IUrlResponse, Error> => {
  return useQuery({
    queryKey: ['reservation/link/automated'],
    queryFn: async () => {
      const data = await linkGet(tenantId);
      getAutomatedVerificationLink(data.verificationUrl);
      return data;
    },
  });
};

export { useGetAutomatedVerificationLink };
