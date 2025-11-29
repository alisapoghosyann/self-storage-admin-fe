import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { CreateTenantRequest } from '@/types/data-types/tenant';
import { PATH_TENANT_CREATE } from './path';

const createTenant = async ({
  data,
  isForNextStep,
  isFromTenant,
}: CreateTenantRequest) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: CreateTenantRequest = await API.post(
      `${PATH_TENANT_CREATE}/${companyId}`,
      { ...data, isForNextStep },
      {
        params: {
          isFromTenant,
          facilityIds: data?.facilityId,
        },
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during tenant creation';

    throw new Error(message);
  }
};

const useCreateTenant = ({ isFromTenant }: { isFromTenant: boolean }) => {
  return useMutation({
    mutationKey: [PATH_TENANT_CREATE],
    mutationFn: async (data: CreateTenantRequest) =>
      await createTenant({ ...data, isFromTenant }),
  });
};

export { useCreateTenant };
