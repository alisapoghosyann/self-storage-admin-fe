import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_TRANSACTIONS } from './path';
import { useQuery } from '@tanstack/react-query';
import useGetAllParams from '@/hooks/useGetAllParams';
import { TransactionsDataResponse } from '@/types/data-types/transactions';
import { useSearchParams } from 'next/navigation';
import { getTransactionsFilters } from '@/helpers/transactions-filters';

interface ITransactionsProps {
  startDate?: string | null;
  endDate?: string | null;
  page?: number | null;
  pageSize?: number | null;
  search?: string | null;
  type?: string[];
  statuses?: string[];
  method?: string[];
  facilityIds?: string[];
  allPages?: boolean;
  forCsv?: boolean;
}

const getTransactions = async ({
  startDate,
  endDate,
  page,
  pageSize,
  search,
  statuses,
  method,
  type,
  facilityIds,
  allPages,
  forCsv,
}: ITransactionsProps) => {
  const companyId = Cookies.get('companyId');

  const result: TransactionsDataResponse = await API.get(
    `${PATH_TRANSACTIONS}/${companyId}`,
    {
      startDate,
      endDate,
      page,
      pageSize,
      search,
      facilityIds,
      transactionStatuses: statuses,
      paymentMethods: method,
      transactionTypes: type,
      allPages,
      forCsv,
    },
  );

  return result;
};

const useTransactions = () => {
  const searchParams = useSearchParams();
  const startDate = searchParams.get('startDate');
  const endDate = searchParams.get('endDate');
  const facilityIds = searchParams.getAll('facilityIds');
  const { method, statuses, type } = getTransactionsFilters(searchParams);
  const { page, pageSize, search } = useGetAllParams({
    getFacilities: false,
    customParams: false,
  });

  return useQuery({
    queryKey: [
      'transactions',
      page,
      pageSize,
      search,
      startDate,
      endDate,
      facilityIds,
      method,
      statuses,
      type,
    ],
    queryFn: () =>
      getTransactions({
        page,
        pageSize,
        search,
        startDate,
        endDate,
        facilityIds,
        method,
        statuses,
        type,
      }),
  });
};

export { useTransactions, getTransactions };
