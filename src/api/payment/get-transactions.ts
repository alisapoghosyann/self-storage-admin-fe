import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { API } from '..';
import Cookies from 'js-cookie';
import { PaymentTransaction } from '@/types/data-types/transactions';
import { PATH_PAYMENT_TRANSACTIONS } from './path';

const getPaymentTransactions = async ({ id }: { id: string }) => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const result: PaymentTransaction[] = await API.get(
      `${PATH_PAYMENT_TRANSACTIONS}/${companyId}/${id}`,
    );
    return result;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';
    toast.error(errorMessage);
    throw new Error(errorMessage);
  }
};

const useGetPaymentTransactions = (id: string) => {
  return useQuery({
    queryKey: ['getPaymentTransactions', id],
    queryFn: () => getPaymentTransactions({ id }),
  });
};

export { useGetPaymentTransactions };
