import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PERMISSIONS } from './path';
import useGetAllParams, { IParams } from '@/hooks/useGetAllParams';
export interface PermissionsResponse {
  data: Record<string, { name: string; id: number }[]>;
  totalPages: number;
  total: number;
}

const getPermissions = async ({
  page,
  pageSize,
  search,
}: IParams): Promise<PermissionsResponse> => {
  const result: PermissionsResponse = await API.get(PATH_PERMISSIONS, {
    name: search,
    pageSize,
    page,
  });
  return result;
};

const usePermissions = () => {
  const { page, pageSize, search } = useGetAllParams({ getFacilities: false });
  return useQuery<PermissionsResponse, Error>({
    queryKey: [PATH_PERMISSIONS, page, pageSize, search],
    queryFn: () => getPermissions({ page, pageSize, search }),
  });
};

export { usePermissions };
