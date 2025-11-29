import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_TENANT } from './path';

const getTenantByPhoneNumber = async ({
  phoneNumbers,
  tenantId,
}: {
  phoneNumbers?: string[];
  tenantId?: number;
}) => {
  const companyId = Cookies.get('companyId') ?? '';

  const response = await API.get<{ [key: string]: boolean }>(
    `${PATH_TENANT}/phone/${companyId}/${tenantId}`,
    { phoneNumbers },
  );
  return response;
};

const useGetTenantByPhoneNumber = ({
  phoneNumbers,
  tenantId,
  success,
  onStart,
  enabled,
}: {
  phoneNumbers: string[];
  tenantId: number;
  success: (data: { [key: string]: boolean }) => void;
  onStart: () => void;
  enabled: boolean;
}) => {
  return useQuery({
    queryKey: [PATH_TENANT, phoneNumbers, tenantId],
    queryFn: async () => {
      onStart();
      const data = await getTenantByPhoneNumber({ phoneNumbers, tenantId });
      success(data);
      return data;
    },
    enabled: enabled && !!phoneNumbers.length,
  });
};

export { useGetTenantByPhoneNumber, getTenantByPhoneNumber };
