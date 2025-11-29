import { PermissionEntry } from '@/types/permissions';
import Cookies from 'js-cookie';

type GetPermissionsForActionProps = {
  action: string;
  facilityList: string[];
  permissionsList?: PermissionEntry[];
};

export const getPermissionsForAction = ({
  action,
  facilityList,
  permissionsList,
}: GetPermissionsForActionProps) => {
  const isAdmin = Cookies.get('isAdmin') === 'true';
  if (isAdmin) return { canCreate: true };
  if (!permissionsList) return;

  const canCreate = facilityList.some((facility) => {
    const facilityPermissions =
      permissionsList.find((p) => p.name === facility)?.permissions || [];
    return facilityPermissions.includes(action);
  });

  return { canCreate };
};
