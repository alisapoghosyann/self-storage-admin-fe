import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_WEBSITE } from './path';
import Cookies from 'js-cookie';
import { IWebsiteRequest } from '@/types/data-types/website';
import { ISelectedFacility } from '@/types/data-types/data';

const updateWebsite = async ({ data }: { data: IWebsiteRequest }) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const facilityIds = data.facilityIds.map(
      (facility: ISelectedFacility) => facility.value,
    );
    const facilityNames = data.facilityIds.map(
      (facility: ISelectedFacility) => facility.label,
    );
    const formData = new FormData();

    formData.append('url', data.url);
    formData.append('recipientEmail', data.recipientEmail);
    formData.append('senderEmail', data.senderEmail);
    formData.append('facilityIds', JSON.stringify(facilityIds));

    if (data.faviconImage) {
      formData.append('faviconImage', data.faviconImage[0]);
    }

    const result = await API.patch(
      `${PATH_WEBSITE}/${companyId}/${data.id}`,
      formData,
      {
        params: {
          facilityNames,
        },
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
      'Something went wrong during website update';
    throw new Error(message);
  }
};
const useUpdateWebsite = () => {
  return useMutation({
    mutationKey: [PATH_WEBSITE],
    mutationFn: updateWebsite,
  });
};

export { useUpdateWebsite };
