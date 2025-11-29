import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_CREATE_PERMISSIONS } from './path';

export interface CreatePermissionsRequest {
  userId: string;
  companyId: number;
  facilityName: string;
  permissions: number[];
}

export interface PermissionsResponse {
  success: boolean;
  message: string;
}

const createUserPermissions = async (
  data: CreatePermissionsRequest,
): Promise<PermissionsResponse> => {
  const result: PermissionsResponse = await API.post(PATH_CREATE_PERMISSIONS, {
    ...data,
  });
  return result;
};

const useCreateUserPermissions = () => {
  return useMutation({
    mutationFn: createUserPermissions,
  });
};

export { useCreateUserPermissions };
