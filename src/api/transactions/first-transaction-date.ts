import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_TRANSACTIONS_DATE } from './path';
import Cookies from 'js-cookie';

const getFirstTransactionDate = async () => {
  const companyId = Cookies.get('companyId');

  const result: string = await API.get(
    `${PATH_TRANSACTIONS_DATE}/${companyId}`,
  );
  if (result) {
    return new Date(result);
  }
  return null;
};

const useFirstTransactionDate = () => {
  return useQuery({
    queryKey: ['firstTransactionDate'],
    queryFn: getFirstTransactionDate,
  });
};

export { useFirstTransactionDate };
