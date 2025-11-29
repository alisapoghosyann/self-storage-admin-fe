import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_WEBSITE_UPDATE } from './path';
import Cookies from 'js-cookie';

interface IUpdateWebsite {
  facilityId: string;
  websiteId: string;
}

const setWebsite = async ({
  facilityId,
  websiteId,
}: {
  facilityId: string;
  websiteId: string;
}) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    await API.post(
      `${PATH_WEBSITE_UPDATE}/${companyId}/${facilityId}/${websiteId}`,
    );
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during website update';
    throw new Error(message);
  }
};

const useSetWebsite = () => {
  return useMutation({
    mutationKey: [PATH_WEBSITE_UPDATE, '/facility-website-update'],
    mutationFn: async (data: IUpdateWebsite) => await setWebsite(data),
  });
};

export { useSetWebsite };
