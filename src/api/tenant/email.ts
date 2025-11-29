import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_TENANT, PATH_TENANT_CREATE } from './path';
import { Tenant } from '@/types/data-types/tenant';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';

interface Facility {
  value: string;
  label: string;
}

const getTenantByEmail = async ({
  email,
  facility,
  isFromTenant = false,
}: {
  email: string;
  facility: Facility;
  isFromTenant?: boolean;
}) => {
  const companyId = Cookies.get('companyId') ?? '';
  const tenantData = await API.post<Tenant>(
    `${PATH_TENANT_CREATE}/${companyId}`,
    {
      email,
      facilityId: facility.value,
      isBusiness: false,
    },
    { params: { isFromTenant, facilityIds: facility.value } },
  );
  return tenantData;
};

const useGetTenantByEmail = ({
  email,
  facility,
  success,
  onStart,
  enabled,
  isFromTenant,
}: {
  email: string;
  facility: Facility;
  success: (data: Tenant) => void;
  onStart: () => void;
  enabled: boolean;
  isFromTenant?: boolean;
}) => {
  return useQuery({
    queryKey: [PATH_TENANT, email],
    queryFn: async () => {
      onStart();

      try {
        const data = await getTenantByEmail({ email, facility, isFromTenant });
        success(data);
        return data;
      } catch (error) {
        onStart();
        const errorMessage =
          error instanceof AxiosError
            ? error?.response?.data?.message
            : 'An unknown error occurred';
        toast.error(errorMessage as string);

        throw new Error(errorMessage);
      }
    },
    retry: false,
    enabled: enabled && !!email,
  });
};

export { useGetTenantByEmail, getTenantByEmail };
