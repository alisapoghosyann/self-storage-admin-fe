import { PermissionEntry } from '../permissions';
import { IFilterData } from './filters';
import { FacilityIds } from './pricing-groups';
import { UnitSize } from './unit-sizes';

interface Facility {
  id: string;
  name: string;
  addressId: number;
  landingPageImageUrl: string | null;
  facilityLogoImageUrl: string | null;
}

interface FacilityUnit {
  id: string;
  facilityId: number;
  unitId: number;
  facility: Facility;
  name: string;
}

interface Pricing {
  price?: number;
  currency?: string;
  pricingPeriod?: string;
  pricingPlatform?: string;
}

interface PricingGroup {
  id: string;
  name: string;
  pricing: Pricing[];
  basePrice: number;
}

export interface Unit {
  id: number;
  name: string;
  pricingGroupId: number;
  filterId: number | null;
  rentable: boolean;
  rentableReason: string;
  doorWidth: string;
  unitType: string;
  doorHeight: string;
  facility: FacilityUnit;
  pricingGroup: PricingGroup;
  unitDimensions: UnitDimensions;
  unitDimensionsId: number;
  filters?: FilterData[];
  selectedOptions: SelectedOptionsData[];
  filterNames: string[];
  packageTypeId?: number;
}

export interface FilterData {
  id: number;
  filterId: number;
  optionId: number;
  unitId: number;
  filter: Filter;
  selectedOptions: FilterOption[];
}
export interface SelectedOptionsData {
  id: number;
  name: string;
  filterId: number;
}

export interface UnitResponse {
  data: Unit[];
  total: number;
  currentPage: number;
  totalPages: number;
  filterList: { id: number; name: string }[];
  facilityList: PermissionEntry[];
}

export interface UnitValueRequest extends UnitValues {
  pricingGroupId: number;
  facilityIds?: number | number[];
  unitDimensionsId: number;
}

export interface FilterOption {
  id: number;
  name: string;
  filterId: number;
}

export interface Filter {
  id: number;
  name: string;
  allowMultipleOptions: boolean;
  isRequired: boolean;
  filterOptions: FilterOption[];
}

export interface UnitValues {
  name: string;
  facility?: FacilityUnit;
  rentable: boolean;
  rentableReason?: string;
  doorWidth?: string;
  doorHeight?: string;
  width: string;
  height: string;
  pricingGroup?: PricingGroup;
  unitDimensions?: { id: string; x: string };
  filterId?: string;
}

export interface UnitFormValues extends UnitValues {
  pricingGroupId: { value: string; label: string };
  facilityIds: FacilityIds;
  unitDimensionsId: { value: string; label: string };
  filters: Record<string, object | null | undefined>;
}

interface PricingGroup {
  id: string;
  name: string;
  pricing: Pricing[];
}

interface UnitDimensions {
  id: number;
  x: number;
  y: number;
  z: number;
}

export interface UnitData {
  id: string;
  name: string;
  facilityId: number;
  pricingGroupId: string;
  rentableReason: string;
  doorWidth: string;
  doorHeight: string;
  unitDimensionsId: string;
  rentable: boolean;
  facility: Facility;
  pricingGroup: PricingGroup;
  unitDimensions: UnitDimensions;
  filters: { filter: Filter; selectedOptions: FilterOption[] }[];
}

export interface IgetFiltersParamsResponse {
  maxPrice: number;
  unitSizes: UnitSize[];
  filters: IFilterData[];
}
