import {
  ModalKey,
  ModalState,
  NoPermissionState,
} from '@/types/data-types/users';
import { useCallback, useState } from 'react';

export const useModalState = () => {
  const [modalState, setModalState] = useState<ModalState>({
    create: false,
    edit: false,
    upload: false,
    delete: false,
    view: false,
    deactivated: false,
    active: false,
    filter: false,
    noPermission: false,
    details: false,
    openedModal: {
      title: null,
      action: null,
      type: null,
    },
  });

  const toggleModal = useCallback(
    (key: ModalKey, value: boolean | NoPermissionState) => {
      setModalState((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );
  return { modalState, toggleModal };
};
