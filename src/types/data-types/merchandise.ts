import { PermissionEntry } from '../permissions';
import { ModalKey, ModalState, NoPermissionState } from './users';

interface FacilityMerchandiseCommon {
  id: number;
  price: number | string;
  inventory: number | string;
}

export interface FacilityMerchandise {
  id: number;
  price: number;
  inventory: number | string;
  facilityId?: number | string;
  facilityName?: string;
  facility?: { id: number; name: string };
}
export interface IFacilityData {
  facilityId?: number | string;
  price: number | string;
  inventory: number | string;
}

export interface FacilityMenuData {
  label: string;
  value: number;
  facilityName?: string;
  price?: string;
  inventory?: number;
}

export interface IPricesData {
  price: number | string;
  inventory: number | string;
  id: string;
}

type FacilityMerchandiseSingle = FacilityMerchandiseCommon & {
  facilityId: number | string;
  facilityName: string;
};

type FacilityMerchandiseTable = FacilityMerchandiseCommon & {
  facility: { id: number; name: string };
  facilityName: string;
};

export interface IFormData {
  facilityMerchandises: FacilityMerchandiseSingle[];
  facilityName: string;
  name: string;
  merchandiseImage: File[] | string;
  merchandiseImageUrl: string;
  facilityData?: IFacilityData[];
  price: number | string;
  inventory: number | string;
  facilities: FacilityMenuData[];
  facilityIds?: FacilityMenuData[];
  prices: IPricesData[];
}
export interface Merchandise {
  id: number;
  name: string;
  merchandiseImageUrl: string;
  facilityMerchandises: FacilityMerchandiseTable[];
  hasMoreFacilities: boolean;
  inUse?: boolean;
}
export type Prices = {
  price: number | string;
  inventory: number | string;
};
export interface MerchandiseFormData {
  id: number;
  merchandiseImage: File[];
  merchandiseImageUrl: string;
  name: string;
  facilityIds: { value: string; label: string }[];
  facilities: string[];
  price: number;
  inventory: number | string;
  facilityName: string;
  facilityList: string[];
  facilityMerchandises: Record<string, number>[];
  total: number;
  currentPage: number;
  totalPages: number;
}

export interface MerchandiseResponse {
  data: MerchandiseFormData[];
  facilityList?: PermissionEntry[];
  total: number;
  currentPage: number;
  totalPages: number;
}

export type DrawnersProps = {
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
  modalState: ModalState;
};

export interface IMerchandiseBoxes extends FacilityMerchandise {
  img?: string;
  name: string;
  count: number;
}
