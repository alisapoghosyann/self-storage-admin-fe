import { transactionsFiltersList } from '@/constants/data/transactions-filters';

interface IFiltersList {
  statuses?: string[];
  type?: string[];
  method?: string[];
}

const getTransactionsFilters = (searchParams: URLSearchParams) => {
  const filtersList: Record<string, string[]> = {};
  transactionsFiltersList.forEach(
    ({ value }) => (filtersList[value] = searchParams.getAll(value)),
  );

  return filtersList as IFiltersList;
};

export { getTransactionsFilters };
