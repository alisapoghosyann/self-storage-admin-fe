import { useGetCurrency } from '@/api/company-settings/currency';

const getCurrencySimbol = (currency: string) =>
  currency === 'eur' ? '€' : '$';

const getCurrency = (): string => {
  const { data: currency } = useGetCurrency();
  return getCurrencySimbol(currency || '');
};

export default getCurrency;
