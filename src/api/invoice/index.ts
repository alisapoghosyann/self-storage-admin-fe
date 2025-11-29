import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { API } from '..';
import { toast } from 'react-toastify';
import { PATH_INVOICE } from './path';
import { InvoiceResponse } from '@/types/data-types/invoice';
import { useSearchParams } from 'next/navigation';
import useGetAllParams from '@/hooks/useGetAllParams';

interface IPaymentDuesProps {
  startDate?: string | null;
  endDate?: string | null;
  page?: number;
  pageSize?: number;
  search?: string | null;
  statuses?: string[];
  facilityIds?: string[];
  isInvoice?: boolean;
  allPages?: boolean;
  forCsv?: boolean;
}

const getPaymentDuesInvoices = async ({
  startDate,
  endDate,
  page,
  pageSize,
  search,
  statuses,
  facilityIds,
  allPages,
  forCsv,
}: IPaymentDuesProps) => {
  const companyId = Cookies.get('companyId');

  try {
    const result: InvoiceResponse = await API.get(
      `${PATH_INVOICE}/${companyId}`,
      {
        startDate,
        endDate,
        page,
        pageSize,
        search,
        statuses,
        facilityIds,
        allPages,
        forCsv,
      },
    );

    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';
    toast.error(errorMessage);
  }
};

const usePaymentDuesInvoices = ({ isInvoice }: IPaymentDuesProps) => {
  const searchParams = useSearchParams();
  const startDate = searchParams.get('startDate');
  const endDate = searchParams.get('endDate');
  const facilityIds = searchParams.getAll('facilityIds');
  const statuses = searchParams.getAll('statuses');
  const { page, pageSize, search } = useGetAllParams({
    getFacilities: false,
    customParams: false,
  });

  return useQuery({
    queryKey: [
      'paymentDues',
      startDate,
      endDate,
      page,
      pageSize,
      search,
      statuses,
      facilityIds,
      isInvoice,
    ],
    queryFn: () =>
      getPaymentDuesInvoices({
        startDate,
        endDate,
        page,
        pageSize,
        search,
        statuses,
        facilityIds,
      }),
    enabled: isInvoice,
  });
};

export { usePaymentDuesInvoices, getPaymentDuesInvoices };
