import { PermissionEntry } from '../permissions';
import { ISelectedFacility } from './data';
import { ModalKey, ModalState, NoPermissionState } from './users';

export interface IWebsiteRequest {
  id?: number;
  url: string;
  recipientEmail: string;
  senderEmail: string;
  faviconImage?: File[] | string;
  facilityIds: ISelectedFacility[];
}

export interface IWebsitesResponseItem {
  id: number;
  url: string;
  recipientEmail: string;
  senderEmail: string;
  faviconImage: string;
  facilityWebsites: IFacilityWebsite[];
  facilityIds: IFacilityItem[];
  inUse?: boolean;
  hasMoreFacilities: boolean;
  facilityLogo: string;
}

export interface IWebsitesResponse {
  data: IWebsitesResponseItem[];
  total: number;
  currentPage: number;
  facilityList: PermissionEntry[];
  totalPages: number;
}

export interface WebsiteTableProps {
  data?: IWebsitesResponse;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
  totalPages: number;
}

export interface WebsiteModalProps {
  toggleModal: (key: ModalKey, value: boolean) => void;
  modalState: ModalState;
}

interface IFacilityWebsite {
  id: number;
  websiteId: number;
  facilityId: number;
  defaultFacility: boolean;
  facility: IFacility;
}

interface IFacility {
  id: number;
  name: string;
}

interface IFacilityItem {
  value: number;
  label: string;
}
