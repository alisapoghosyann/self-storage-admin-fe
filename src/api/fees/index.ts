import { useQuery } from '@tanstack/react-query';
import { PATH_FEES } from './path';
import Cookies from 'js-cookie';
import { API } from '..';
import { FeesResponse } from '@/types/data-types/fees';
import { useFacilityStore } from '@/store/zustand/facility';
import useGetAllParams from '@/hooks/useGetAllParams';

export const getFees = async ({
  page,
  pageSize,
  search,
  facilityIds,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facilityIds?: number | number[] | null;
}) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result = await API.get(`${PATH_FEES}/${companyId}`, {
    name: search,
    pageSize,
    page,
    facilityIds,
  });
  return result as FeesResponse;
};

const useFees = () => {
  const { updateFacility } = useFacilityStore();
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });
  return useQuery({
    queryKey: [PATH_FEES, page, pageSize, search, facilityIds],
    queryFn: async () => {
      const data = await getFees({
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

export { useFees };
