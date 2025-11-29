import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';
import { PATH_RENTAL } from './path';
import Cookies from 'js-cookie';
import { ReservationTableData } from '@/types/data-types/reservations';

type RentalResponse = {
  data: ReservationTableData[];
  currentPage: number;
  totalPages: number;
};
const getRentals = async ({
  page,
  pageSize,
  search,
  facility,
  id,
  isDraft = false,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facility: string | string[];
  id: string;
  isDraft?: boolean;
}): Promise<RentalResponse> => {
  const companyId = Cookies.get('companyId') ?? '';
  const result: RentalResponse = await API.get(`${PATH_RENTAL}/${companyId}`, {
    name: search,
    pageSize,
    page,
    facilityIds: facility,
    tenantId: id,
    isDraft: isDraft,
  });
  return result;
};

const useRentalsLazy = ({
  pageSize = 10,
  search = null,
  facility,
  enabled,
  id,
  isDraft,
}: {
  id: string;
  pageSize?: number;
  search?: string | null;
  isDraft?: boolean;
  facility: string | string[];
  enabled?: boolean;
}) => {
  return useInfiniteQuery<RentalResponse, Error>({
    queryKey: ['rentals', search, pageSize, facility, id, isDraft],
    queryFn: ({ pageParam = 1 }) =>
      getRentals({
        page: pageParam as number,
        pageSize,
        search,
        facility,
        id,
        isDraft,
      }),
    getNextPageParam: (lastPage) => {
      return lastPage.currentPage < lastPage.totalPages &&
        lastPage.data.length > 0
        ? lastPage.currentPage + 1
        : undefined;
    },
    initialPageParam: 1,
    getPreviousPageParam: (firstPage) => {
      return firstPage.currentPage > 1 ? firstPage.currentPage - 1 : undefined;
    },
    enabled,
    placeholderData: keepPreviousData,
  });
};

export { useRentalsLazy };
