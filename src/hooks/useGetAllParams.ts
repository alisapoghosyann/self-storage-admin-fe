import { useGetFacilities } from '@/api/indexed-db/facilities';
import { PAGE_SIZE_OPTIONS } from '@/constants/data/options';
import { findTabByName } from '@/helpers/tabs';
import { TabNameEnum } from '@/types/enums/enums';
import { useSearchParams } from 'next/navigation';

export interface IParams {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facilityIds?: number[] | null;
  filters?: string | string[];
  minPrice?: number;
  maxPrice?: number;
  unitSize?: string | string[];
  period?: string;
}

const getCustomParams = (searchParams: URLSearchParams) => {
  const minPriceParam = searchParams.get('minPrice') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';
  const filters = searchParams.getAll('filters') || '';
  const unitSize = searchParams.getAll('unitSize') || '';
  const maxPrice = maxPriceParam ? parseInt(maxPriceParam, 10) : undefined;
  const minPrice = minPriceParam ? parseInt(minPriceParam, 10) : undefined;
  const period = searchParams.get('period') || TabNameEnum.Monthly;

  return {
    minPrice,
    maxPrice,
    filters,
    unitSize,
    period,
  };
};

const getFacilityParams = (searchParams: URLSearchParams) => {
  const { data: facilities } = useGetFacilities() || [];
  const tab = searchParams.get('tab') ?? '';
  const tabs = facilities?.flatMap(({ id, name }) => ({ id, name })) || [];
  const paramTab = findTabByName(tab, tabs);
  const facility = facilities?.flatMap(({ id }) => id) || [];

  return paramTab ? [paramTab.id] : facility;
};

const useGetAllParams = ({
  customParams,
  getFacilities = true,
}: {
  customParams?: boolean;
  getFacilities?: boolean;
}): IParams => {
  const searchParams = useSearchParams();
  const search = searchParams.get('search');
  const pageParam = searchParams.get('page');
  const page = pageParam ? parseInt(pageParam, 10) : 1;
  const pageSizeParam = searchParams.get('pageSize');
  const parsedPageSize = pageSizeParam
    ? parseInt(pageSizeParam, 10)
    : PAGE_SIZE_OPTIONS[0];
  const pageSize = PAGE_SIZE_OPTIONS.includes(parsedPageSize)
    ? parsedPageSize
    : PAGE_SIZE_OPTIONS[0];

  const facilityIds = getFacilities ? getFacilityParams(searchParams) : null;
  const customParam = customParams ? getCustomParams(searchParams) : null;

  return {
    search,
    page,
    pageSize,
    facilityIds,
    ...customParam,
  };
};

export default useGetAllParams;
