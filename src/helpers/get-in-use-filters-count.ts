import { useSearchParams } from 'next/navigation';

const getInUseFiltersCount = (countFacilites: boolean = false) => {
  const searchParams = useSearchParams();

  const filters = searchParams.getAll('filters') || '';
  const minPriceParam = searchParams.get('minPrice') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';
  const transactionType = searchParams.getAll('type') || [];
  const transactionStatus = searchParams.getAll('statuses') || [];
  const transactionMethod = searchParams.getAll('method') || [];
  const unitSize = searchParams.getAll('unitSizes') || '';
  const maxPrice = maxPriceParam ? parseInt(maxPriceParam, 10) : 100;
  const minPrice = minPriceParam ? parseInt(minPriceParam, 10) : 0;

  const filtersCount = () => {
    let count = 0;
    count += minPrice == 0 ? 0 : 1;
    count += maxPrice == 100 ? 0 : 1;
    count += unitSize.length || 0;
    count += filters.length || 0;
    count += transactionType.length || 0;
    count += transactionStatus.length || 0;
    count += transactionMethod.length || 0;

    if (countFacilites)
      count += searchParams.getAll('facilityIds')?.length || 0;

    return count == 0 ? '' : `(${count})`;
  };

  return filtersCount();
};

export default getInUseFiltersCount;
