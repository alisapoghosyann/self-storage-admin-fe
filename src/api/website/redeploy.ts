import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_WEBSITE } from './path'; // Make sure to define this constant
import Cookies from 'js-cookie';

interface RedeployWebsitePayload {
  name: string;
}

const redeployWebsite = async ({ name }: RedeployWebsitePayload) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result = await API.post(`${PATH_WEBSITE}/deploy/${companyId}`, {
      name,
    });

    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during website redeployment';
    throw new Error(message);
  }
};

const useRedeployWebsite = () => {
  return useMutation({
    mutationKey: [PATH_WEBSITE],
    mutationFn: redeployWebsite,
  });
};

export { useRedeployWebsite };
