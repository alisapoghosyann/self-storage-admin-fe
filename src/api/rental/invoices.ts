import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { API } from '..';
import { PATH_RENTAL_INVOICES } from './path';
import { toast } from 'react-toastify';
import { InvoiceResponse } from '@/types/data-types/invoice';
import { useSearchParams } from 'next/navigation';
import useGetAllParams from '@/hooks/useGetAllParams';

interface IRentalInvoice {
  startDate?: string | null;
  endDate?: string | null;
  statuses?: string[];
  facilityIds?: string[];
  isRental?: boolean;
  allPages?: boolean;
  page?: number;
  pageSize?: number;
  search?: string | null;
  forCsv?: boolean;
}

const getPaymentDuesRental = async ({
  startDate,
  endDate,
  statuses,
  facilityIds,
  allPages,
  page,
  forCsv,
  pageSize,
  search,
}: IRentalInvoice) => {
  const companyId = Cookies.get('companyId');

  try {
    const result: InvoiceResponse = await API.get(
      `${PATH_RENTAL_INVOICES}/${companyId}`,
      {
        startDate,
        endDate,
        statuses,
        facilityIds,
        allPages,
        page,
        forCsv,
        pageSize,
        search,
      },
    );

    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';
    toast.error(errorMessage);
  }
};

const usePaymentDuesRental = ({ isRental }: IRentalInvoice) => {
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
      'invoicesPaymentDues',
      startDate,
      endDate,
      statuses,
      facilityIds,
      page,
      pageSize,
      search,
    ],
    queryFn: () =>
      getPaymentDuesRental({
        startDate,
        endDate,
        statuses,
        facilityIds,
        page,
        pageSize,
        search,
      }),
    enabled: isRental,
  });
};

export { usePaymentDuesRental, getPaymentDuesRental };
