import { PermissionEntry } from '../permissions';
import { ModalKey, ModalState, NoPermissionState } from './users';

export interface Facility {
  id: number;
  name: string;
  addressId: number;
  landingPageImageUrl: string | null;
  facilityLogoImageUrl: string | null;
}

export interface FacilityUnitSize {
  id: number;
  facilityId: number;
  unitSizeId: number;
  facility: Facility;
}

export interface UnitSize {
  id: string;
  name: string;
  min_size_sqft: number;
  max_size_sqft: number;
  facilityUnitSize: FacilityUnitSize[];
  hasMoreFacilities: boolean;
}

export interface UnitSizesResponse {
  data: UnitSize[];
  total: number;
  currentPage: number;
  totalPages: number;
  facilityList: PermissionEntry[];
}

export type UnitSizeValue = {
  name: string;
  min_size_sqft: number;
  max_size_sqft: number;
  facilityIds?: { value: string; label: string }[];
  facilityUnitSize?: { facility: { name: string; id: string } }[];
};

export type UnitSizeValueRequest = {
  name: string;
  min_size_sqft: number;
  max_size_sqft: number;
  facilityIds?: number[];
};

export type DrawnersProps = {
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
  modalState: ModalState;
};

export type FacilityProps = {
  toggleModal: (key: ModalKey, value: boolean) => void;
  modalState: ModalState;
};
