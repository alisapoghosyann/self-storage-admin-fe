import { PermissionEntry } from '../permissions';

export interface Fee extends FeeData {
  hasMoreFacilities: boolean;
  inUse?: boolean;
}

export interface FeeData {
  id: string;
  name: string;
  description: string;
  amount: string;
  category: string;
  feesFacilities: { id: string; facility: { id: number; name: string } }[];
}

export interface FeesResponse {
  data: FeeData[];
  total: number;
  currentPage: number;
  totalPages: number;
  facilityList: PermissionEntry[];
}

export interface FeePayload {
  name: string;
  description?: string;
  amount: string;
  category: string;
  facilityIds: number[];
}
