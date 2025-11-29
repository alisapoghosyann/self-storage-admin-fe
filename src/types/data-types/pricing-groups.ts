import { PermissionEntry } from '../permissions';
import { Facility } from './unit-sizes';

export interface Pricing {
  id: string;
  price: string;
  currency: string;
  pricingPeriod: string;
  pricingPlatform: string;
  pricingGroupId: number;
}

export interface FacilityPricingGroup {
  id: number;
  facilityId: number;
  unitSizeId: number;
  facility: Facility;
}

export interface PricingGroup {
  id: number;
  name: string;
  pricing: Pricing[];
  allowMultipleOptions: boolean;
  isRequired: boolean;
  filterOptions: IOption[];
  facilityPricing: FacilityPricingGroup[];
  hasMoreFacilities: boolean;
  inUse?: boolean;
}

interface IOption {
  name: string;
  id: string;
}
export interface PricingGroupResponse {
  data: PricingGroup[];
  total: number;
  currentPage: number;
  totalPages: number;
  facilityList: PermissionEntry[];
}

export interface PricingItemSingle {
  id?: string;
  pricingPeriod: '' | 'monthly' | 'annual';
  pricingPlatform: '' | 'store' | 'web';
  price: string;
  currency: string;
}

export interface PricingItems {
  pricingItems: PricingItemSingle[];
}
export interface PricingValues {
  facilityPricing?: { facility: IOption }[];
  pricingItems?:
    | {
        currency?: string | undefined;
        pricingPeriod: string;
        pricingPlatform: string;
        price: string;
      }[]
    | undefined;
  name: string;
  pricing?: IPricing[] | undefined;
  basePrice: number;
}

export interface IPricing {
  currency?: string | undefined;
  pricingPeriod: string;
  pricingPlatform: string;
  price: string;
  id: string;
}
export interface FacilityIds {
  value: number;
  label: string;
}
