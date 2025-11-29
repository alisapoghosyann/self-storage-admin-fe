import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_WEBSITE_CREATE } from './path';
import Cookies from 'js-cookie';
import { IWebsiteRequest } from '@/types/data-types/website';
import { ISelectedFacility } from '@/types/data-types/data';

const createWebsite = async ({ data }: { data: IWebsiteRequest }) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const formData = new FormData();

    const facilityIds = data.facilityIds.map(
      (facility: ISelectedFacility) => facility.value,
    );

    formData.append('url', data.url);
    formData.append('recipientEmail', data.recipientEmail);
    formData.append('senderEmail', data.senderEmail);
    formData.append('facilityIds', JSON.stringify(facilityIds));

    if (data.faviconImage) {
      formData.append('faviconImage', data.faviconImage[0]);
    }

    const result = await API.post(
      `${PATH_WEBSITE_CREATE}/${companyId}`,
      formData,
      {
        params: { facilityIds },
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during website creation';
    throw new Error(message);
  }
};
const useCreateWebsite = () => {
  return useMutation({
    mutationKey: [PATH_WEBSITE_CREATE],
    mutationFn: createWebsite,
  });
};

export { useCreateWebsite };
