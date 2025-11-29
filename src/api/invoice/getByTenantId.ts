import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';
import { PATH_INVOICE_TENANT_ID } from './path';
import { API } from '..';
import { Invoice } from '@/types/data-types/invoice';
const getInvoiceByTenantId = async ({ tenantId }: { tenantId: string }) => {
  const companyId = Cookies.get('companyId') ?? '';

  try {
    const result: Invoice[] = await API.get(
      `${PATH_INVOICE_TENANT_ID}/${companyId}/${tenantId}`,
    );
    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';
    toast.error(errorMessage);
    throw new Error(errorMessage);
  }
};

const useGetInvoiceByTenantId = (tenantId: string) => {
  return useQuery({
    queryKey: [PATH_INVOICE_TENANT_ID, 'getInvoiceByTenantId', tenantId],
    queryFn: () => getInvoiceByTenantId({ tenantId }),
    enabled: !!tenantId,
  });
};

export { useGetInvoiceByTenantId };
