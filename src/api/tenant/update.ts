import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { PATH_TENANT_CHANGE } from './path';
import { CreateTenantRequest } from '@/types/data-types/tenant';

const changeTenant = async ({
  data,
  tenantId,
  rentalId,
  isForNextStep,
  isFromTenant,
}: CreateTenantRequest) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';
    const result: CreateTenantRequest = await API.patch(
      `${PATH_TENANT_CHANGE}/${companyId}/${tenantId}/${rentalId}`,
      { ...data, isForNextStep },
      { params: { isFromTenant } },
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

const useChangeTenant = ({ isFromTenant }: { isFromTenant: boolean }) => {
  return useMutation({
    mutationKey: [PATH_TENANT_CHANGE],
    mutationFn: async (data: CreateTenantRequest) =>
      await changeTenant({ ...data, isFromTenant }),
  });
};

export { useChangeTenant };
