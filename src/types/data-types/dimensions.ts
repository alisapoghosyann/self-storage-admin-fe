import { PermissionEntry } from '../permissions';
import { FacilityIds } from './pricing-groups';
import { Facility } from './unit-sizes';

export interface Dimension extends DimensionData {
  facilityList: { name: string; id: number }[];
  hasMoreFacilities: boolean;
  inUse?: boolean;
}

export interface DimensionData {
  id?: string;
  unitDimensionsFacility?: facilityDimension[];
  x: number;
  y: number;
  z?: number | null;
}

export interface DimensionValues {
  length: number;
  width: number;
  height?: number | null;
  facilityIds: FacilityIds[];
  id?: string;
}

export interface facilityDimension {
  id: string;
  facilityId: number;
  unitSizeId: number;
  facility: Facility;
}

export interface DimensionsResponse {
  data: Dimension[];
  total: number;
  currentPage: number;
  totalPages: number;
  facilityList: PermissionEntry[];
}
