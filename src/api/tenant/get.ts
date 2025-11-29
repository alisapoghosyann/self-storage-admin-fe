import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_TENANT } from './path';
import { BackendTenantData } from '@/types/data-types/tenant';
import { transformTenantDataToFormValues } from '@/helpers/tranform-tenant-data';

const getTenantById = async ({ id }: { id?: string }) => {
  const companyId = Cookies.get('companyId') ?? '';

  const tenantData: BackendTenantData = await API.get(
    `${PATH_TENANT}/${companyId}/${id}`,
  );
  const { facilityIds, ...rest } = transformTenantDataToFormValues(tenantData);

  localStorage.setItem('reservationForm', JSON.stringify({ ...rest }));
  return { facilityIds, ...rest };
};

const useGetTenants = ({ id }: { id: string }) => {
  return useQuery({
    queryKey: [PATH_TENANT, id],
    queryFn: () => getTenantById({ id }),
    enabled: !!id,
  });
};

export { useGetTenants, getTenantById };
