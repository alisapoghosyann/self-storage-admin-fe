import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { PATH_CONTACT_CREATE } from './path';
import { CreateContactRequest } from '@/types/data-types/tenant';

const createContact = async ({
  data,
  rentalId,
  tenantId,
  facilityIds,
}: CreateContactRequest) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result = await API.post(
      `${PATH_CONTACT_CREATE}/${companyId}/${tenantId}/${rentalId}`,
      data,
      { params: { facilityIds } },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during contact creation';

    throw new Error(message);
  }
};

const useCreateContact = () => {
  return useMutation({
    mutationKey: [PATH_CONTACT_CREATE],
    mutationFn: createContact,
  });
};

export { useCreateContact };
