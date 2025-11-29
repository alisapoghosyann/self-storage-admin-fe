import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_USERS } from './path';
import { User } from '@/types/data-types/users';
import { FacilityPermissions } from '@/types/data-types/permissions';
import Cookies from 'js-cookie';
import useGetAllParams from '@/hooks/useGetAllParams';
import { PermissionEntry } from '@/types/permissions';

export interface UsersResponse {
  data: FacilityPermissions[];
  user: User;
  facilityList: PermissionEntry[];
  total: number;
  currentPage: number;
  totalPages: number;
}

const getUsers = async ({
  page,
  pageSize,
  search,
  facilityIds,
}: {
  page?: number;
  pageSize?: number;
  search?: string | null;
  facilityIds?: number | number[] | null;
}): Promise<UsersResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: UsersResponse = await API.get(`${PATH_USERS}/${companyId}`, {
    page,
    pageSize,
    name: search,
    facilityIds,
  });

  return result;
};

const useUsers = () => {
  const { page, pageSize, search, facilityIds } = useGetAllParams({
    getFacilities: true,
  });

  return useQuery<UsersResponse, Error>({
    queryKey: [PATH_USERS, page, pageSize, search, facilityIds],
    queryFn: () => getUsers({ page, pageSize, search, facilityIds }),
  });
};

export { useUsers };
