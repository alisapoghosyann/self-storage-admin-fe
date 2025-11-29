import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_MERCHANDISE } from './path';
import { MerchandiseResponse } from '@/types/data-types/merchandise';
import useGetAllParams, { IParams } from '@/hooks/useGetAllParams';

const getMerchandise = async ({
  page,
  pageSize,
  search,
  facilityIds,
}: IParams): Promise<MerchandiseResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: MerchandiseResponse = await API.get(
    `${PATH_MERCHANDISE}/${companyId}/`,
    {
      name: search,
      pageSize,
      page,
      facilityIds,
    },
  );
  return result;
};

const useMerchandise = ({
  facility,
  debouncedSearch = '',
}: {
  facility?: number;
  debouncedSearch?: string | null;
}) => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });

  return useQuery<MerchandiseResponse, Error>({
    queryKey: [
      'merchandise',
      page,
      pageSize,
      search,
      debouncedSearch,
      facility,
      facilityIds,
    ],
    queryFn: () =>
      getMerchandise({
        page: facility ? undefined : page,
        pageSize: facility ? undefined : pageSize,
        search: debouncedSearch ?? search,
        facilityIds: facility ? [facility] : facilityIds,
      }),
  });
};

export { useMerchandise };
