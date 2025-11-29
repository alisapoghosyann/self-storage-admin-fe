import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { CurrencyEnum } from '@/types/data-types/currency';
import { PATH_COMPANY_CURRENCY } from './path';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';

const getCurrency = async (): Promise<CurrencyEnum | void> => {
  const cookieCurrency = Cookies.get('currency') as CurrencyEnum | undefined;
  if (cookieCurrency) return cookieCurrency;
  const companyId = Cookies.get('companyId') ?? '';
  try {
    const result: CurrencyEnum = await API.get(
      `${PATH_COMPANY_CURRENCY}/${companyId}`,
    );
    Cookies.set('currency', result);
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong while creating the Stripe card setup.';
    toast.error(message);
  }
};

const useGetCurrency = () => {
  return useQuery({
    queryKey: ['currency'],
    queryFn: getCurrency,
  });
};

export { useGetCurrency };
