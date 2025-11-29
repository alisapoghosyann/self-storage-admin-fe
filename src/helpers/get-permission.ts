import { IFacility } from '@/store/zustand/facility';
import { PermissionEntry } from '@/types/permissions';
import Cookies from 'js-cookie';

type UpdateFacilityFn = (facilityData: IFacility[]) => void;

export type PermissionsListType = {
  id: number | string;
  name: string;
}[];

type GetFacilitiesWithPermissionProps = {
  action: string;
  facilityList?: string[];
  permissionsList?: PermissionEntry[];
  facilities?: IFacility[];
  updateFacility?: UpdateFacilityFn;
};

export const getFacilitiesWithPermission = ({
  action,
  facilityList,
  permissionsList,
  facilities,
  updateFacility,
}: GetFacilitiesWithPermissionProps) => {
  const isAdmin = Cookies.get('isAdmin') === 'true';

  if (isAdmin && facilities && updateFacility) {
    updateFacility(facilities);
    return facilities;
  }

  if (!permissionsList || !facilities) return [];

  const data = facilities
    .filter((facility) => {
      const isInList = facilityList?.includes(String(facility.id));
      const matchedPermissions = permissionsList.find(
        (perm) => perm.name === facility.name,
      )?.permissions;

      return isInList && matchedPermissions?.includes(action);
    })
    .map((facility) => ({
      id: facility.id,
      name: facility.name,
    }));

  if (updateFacility) {
    updateFacility(data);
  }

  return data;
};
