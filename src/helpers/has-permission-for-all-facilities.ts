import { IFacility } from '@/store/zustand/facility';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import { PermissionEntry } from '@/types/permissions';
import Cookies from 'js-cookie';

type UpdateFacilityFn = (facilityData: IFacility[]) => void;

type hasPermissionForAllFacilitiesProps = {
  permissionsList?: PermissionEntry[];
  action: string;
  currentFacilities: string[];
  hasMoreFacilities?: boolean;
  updateFacility?: UpdateFacilityFn;
  allActiveFacilities?: IFacility[];
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
  currentPage: string;
  inUse?: boolean | undefined;
};

export const hasPermissionForAllFacilities = ({
  permissionsList,
  action,
  currentFacilities,
  hasMoreFacilities,
  updateFacility,
  allActiveFacilities,
  toggleModal,
  currentPage,
  inUse,
}: hasPermissionForAllFacilitiesProps): boolean | string => {
  const actionKey = action.split(' ').pop()?.toLocaleLowerCase();

  const getPermissionsForFacility = (facilityId: number) =>
    permissionsList?.find((p) => p.id === facilityId)?.permissions ?? [];

  const activeFacilities = allActiveFacilities?.map((facility) => ({
    id: facility.id,
    name: facility.name,
    permissions: getPermissionsForFacility(facility.id),
  }));

  const isAdmin = Cookies.get('isAdmin');
  if (isAdmin === 'true' && activeFacilities && updateFacility) {
    if (inUse && actionKey === 'delete') {
      toggleModal('noPermission', true);
      toggleModal('openedModal', {
        action: 'Delete',
        type: 'inUse',
        title: currentPage,
      });
      return 'no permission in use';
    }

    updateFacility(activeFacilities);
    return 'full access';
  }

  if (hasMoreFacilities) {
    toggleModal('noPermission', true);
    toggleModal('openedModal', {
      action: actionKey === 'edit' ? 'Edit' : 'Delete',
      type: 'partial',
      title: currentPage,
    });
    return 'no access has more';
  }

  if (actionKey === 'edit') {
    const data = activeFacilities?.filter((facility) => {
      const permissions = facility.permissions.map((p) =>
        p.split(' ').pop()?.toLocaleLowerCase(),
      );

      return permissions?.includes('edit') && permissions?.includes('create');
    });

    if (updateFacility && data && data.length) {
      updateFacility(data);
      return 'full access';
    }
  }

  const isAllValid = currentFacilities.every((f) =>
    getPermissionsForFacility(Number(f))
      .map((i) => i.toUpperCase())
      .includes(action.toUpperCase()),
  );

  if (isAllValid) {
    if (actionKey === 'delete' && inUse) {
      toggleModal('noPermission', true);
      toggleModal('openedModal', {
        action: 'Delete',
        type: 'inUse',
        title: currentPage,
      });
      return 'no permission in use';
    }
    return 'full access';
  }

  const partValid = currentFacilities.some((f) =>
    getPermissionsForFacility(Number(f))
      .map((i) => i.toUpperCase())
      .includes(action.toUpperCase()),
  );

  if (partValid) {
    toggleModal('noPermission', true);
    toggleModal('openedModal', {
      action: actionKey === 'edit' ? 'Edit' : 'Delete',
      type: 'partial',
      title: currentPage,
    });
    return `part ${actionKey}`;
  }

  toggleModal('noPermission', true);
  toggleModal('openedModal', {
    action: actionKey === 'edit' ? 'Edit' : 'Delete',
    type: 'full',
    title: currentPage,
  });

  return `no access ${actionKey}`;
};
