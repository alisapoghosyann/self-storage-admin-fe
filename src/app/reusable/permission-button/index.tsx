import React from 'react';
import Button from '@/app/elements/button/button';
import { getPermissionsForAction } from '@/helpers/permission-action';
import { useFacilityStore } from '@/store/zustand/facility';
import { ModalKey } from '@/types/data-types/users';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { PermissionEntry } from '@/types/permissions';

interface PermissionButtonProps {
  action: string;
  modalKey: ModalKey;
  toggleModal: (key: ModalKey, value: boolean) => void;
  permissionsList?: PermissionEntry[];
  title?: string;
}

const PermissionButton = ({
  action,
  modalKey,
  toggleModal,
  permissionsList,
  title = 'Create',
}: PermissionButtonProps) => {
  const { updateFacilityWithActions, updateFacility } = useFacilityStore();
  const searchParams = useSearchParams();
  const { data: facilities } = useGetFacilities();
  const facilityList = facilities?.map((facility) => facility.name) || [];

  const permission = getPermissionsForAction({
    action,
    facilityList,
    permissionsList,
  });
  if (!permission?.canCreate) return null;

  const getFacilitiesWithActionPermission = () => {
    if (facilities && permissionsList) {
      updateFacilityWithActions({
        action,
        facilities,
        facilitiesWithActions: permissionsList,
      });
    } else if (facilities) {
      updateFacility(facilities || []);
    }
  };

  return (
    <Button
      onClick={() => {
        closeDrawner({ searchParams });
        toggleModal(modalKey, true);
        getFacilitiesWithActionPermission();
      }}
      type="button"
    >
      {title}
    </Button>
  );
};

export default PermissionButton;
