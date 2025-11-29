import { PhoneNumber } from './phone-number';

export type User = {
  firstName: string;
  lastName: string;
  id: string;
  jobTitle: string;
  phoneNumbers: PhoneNumber[];
  status: string;
  email: string;
  profilePicture?: string;
  hasMoreFacilities: boolean;
  facilityList: {
    id: number;
    name: string;
    permissions: { id: number; name: string }[];
  }[];
  inUse: false;
};

export type StatusVariant = 'pending' | 'deactivated' | 'active';
export interface UserFormValues {
  email: string;
  firstName: string;
  lastName?: string;
  jobTitle: string;
  phoneNumbers: PhoneNumber[];
  chosenFacilities: { name: string; id: number }[];
  chosenPermissions: {
    facility: string;
    permissions?: { name: string; id: number; facilityId: number }[];
  }[];
}

export interface BEPhoneNumber extends Omit<PhoneNumber, 'phoneNumber'> {
  phoneNumber?: number;
}
export interface CreateUserRequestBody {
  companyId?: number;
  email: string;
  firstName: string;
  lastName?: string;
  jobTitle: string;
  phone: BEPhoneNumber[];
  permissions: {
    facilityName: string;
    companyId: number;
    permissions: number[];
  }[];
}
export interface ResetPasswordRequest {
  password: string;
  resetHash: string;
}

export type ModalKey =
  | 'create'
  | 'edit'
  | 'delete'
  | 'view'
  | 'active'
  | 'upload'
  | 'deactivated'
  | 'filter'
  | 'noPermission'
  | 'openedModal'
  | 'details';

export type NoPermissionState = {
  title: string | null;
  action: 'Edit' | 'Delete' | null;
  type: 'full' | 'partial' | 'inUse' | null;
};

export type ModalState = Omit<Record<ModalKey, boolean>, 'openedModal'> & {
  openedModal: NoPermissionState;
};
