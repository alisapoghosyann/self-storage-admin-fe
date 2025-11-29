import { PermissionEntry } from '../permissions';
import { FacilityIds } from './pricing-groups';

export interface IUnitDimension {
  id: string;
  x: string;
  y: string;
  z: string;
}

export interface Package {
  id: number;
  name: string;
  unitDimensionId: number;
  unitDimension: IUnitDimension;
  packageTypes?: PackageTypeIncoming[];
  facility: { id: number; name: string };
  packageImage?: string;
}

export interface PackageTypeIncoming {
  name?: string;
  id: number;
  units?: Unit[];
  price: string;
  exampleUnit: {
    id: number;
    name: string;
    pricingGroup: { basePrice: string };
  };
}
export interface PackageType {
  name?: string;
  price?: number;
  features?: number[];
  units?: number[];
  filterIds?: string[];
}

export interface PackageResponse {
  data: Package[];
  total: number;
  currentPage: number;
  totalPages: number;
  facilityList: PermissionEntry[];
}

export interface PackagesValues {
  name: string;
  unitDimensionId?: number;
  types?: PackageType[];
  facilityId?: string;
  facilityIds?: string[];
  packageImage?: string;
}
export interface Feature {
  label: string;
  value: string;
  featureId?: number;
  feature?: { name: string };
}

export interface Unit {
  label: string;
  unitId?: number;
  value: string;
  unit?: { name: string };
}

export interface TypeName {
  typeName: string;
  exampleUnit: IValue;
  price?: string;
  units?: IValue[];
  filterIds?: string[];
  packageTypeId?: number;
  excludedUnits?: { label: string; value: number }[];
}

export interface FormData {
  packageName: string;
  unitDimension: IValue;
  typeName?: TypeName[];
  facilityIds?: FacilityIds;
  packageImage?: string;
}

export interface IValue {
  label: string;
  value: string;
}

export interface PackageData {
  name: string;
  unitDimensionId?: number;
  packageImage?: string;
  facilityId?: string;
  types?: PackageType[];
}
