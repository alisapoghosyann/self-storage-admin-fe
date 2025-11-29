import { useQuery } from '@tanstack/react-query';
import { PATH_TAX } from './path';
import Cookies from 'js-cookie';
import { API } from '..';
import { TaxsResponse } from '@/types/data-types/tax';
import { useFacilityStore } from '@/store/zustand/facility';
import useGetAllParams from '@/hooks/useGetAllParams';

export const getTaxes = async ({
  search,
  page,
  pageSize,
  facilityIds,
  isAll,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facilityIds?: number | number[] | null;
  isAll?: boolean;
}) => {
  const companyId = Cookies.get('companyId') ?? '';
  const params = !isAll ? { page, pageSize, name: search, facilityIds } : null;
  const result = await API.get(`${PATH_TAX}/${companyId}`, params);

  return result as TaxsResponse;
};

const useTaxes = () => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });

  const { updateFacility } = useFacilityStore();
  return useQuery({
    queryKey: [PATH_TAX, page, pageSize, search, facilityIds],
    queryFn: async () => {
      const data = await getTaxes({
        page,
        pageSize,
        search,
        facilityIds,
      });
      updateFacility(data.facilityList);
      return data;
    },
  });
};

export { useTaxes };
