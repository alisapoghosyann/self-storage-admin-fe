import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_USER_PERMISSIONS } from './path';
import { PermissionsResponse } from '@/types/data-types/permissions';

const getUserPermissions = async ({
  page,
  pageSize,
  search,
  id,
  facility,
}: {
  page: number;
  pageSize: number;
  search?: string;
  id: string;
  facility: string;
}): Promise<PermissionsResponse> => {
  const result: PermissionsResponse = await API.get(
    `${PATH_USER_PERMISSIONS(id)}/?pageSize=${pageSize}&page=${page}&name=${search}&facilityName=${facility}`,
  );
  return result;
};

const useUserPermissions = ({
  page,
  pageSize,
  search,
  id,
  facility,
}: {
  page: number;
  pageSize: number;
  search?: string;
  id: string;
  facility: string;
}) => {
  return useQuery<PermissionsResponse, Error>({
    queryKey: ['permissions', page, pageSize, search, id, facility],
    queryFn: () => getUserPermissions({ page, pageSize, search, id, facility }),
  });
};

export { useUserPermissions };
