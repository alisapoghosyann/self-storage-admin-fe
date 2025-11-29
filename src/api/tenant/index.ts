import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_TENANT } from './path';
import Cookies from 'js-cookie';
import useGetAllParams, { IParams } from '@/hooks/useGetAllParams';
import { TenantDataResponse, TenantType } from '@/types/data-types/tenant';

const getTenants = async ({
  page,
  pageSize,
  search,
  facilityIds,
  type,
}: IParams & {
  type: TenantType;
}) => {
  const companyId = Cookies.get('companyId') ?? '';
  const result: TenantDataResponse = await API.get(
    `${PATH_TENANT}/${companyId}/`,
    {
      page,
      pageSize,
      name: search,
      facilityIds,
      type,
    },
  );
  return result;
};

const useTenants = ({ type }: { type: TenantType }) => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
    customParams: false,
  });

  return useQuery({
    queryKey: ['tenants', page, pageSize, search, facilityIds, type],
    queryFn: () =>
      getTenants({
        page,
        pageSize,
        search,
        facilityIds,
        type,
      }),
  });
};

export { useTenants };
