import { IFacility } from '@/store/zustand/facility';
import { FacilityIds } from './pricing-groups';
import { PermissionEntry } from '../permissions';

export interface InsuranceTier {
  id: number | string;
  name: string;
  coverageAmount: number | string;
  coveragePercentage: number | string;
  premiumAmount: number;
}

export interface Facility {
  id: number;
  name: string;
}

export interface InsurancePolicy {
  id: number;
  name: string;
  isActive: boolean;
  insuranceCompanyTiers: InsuranceTier[];
  facilityInsuranceCompanies: FacilityInsuranceCompany[];
  hasMoreFacilities: boolean;
}

export interface InsuranceResponse {
  data: InsurancePolicy[];
  total: number;
  currentPage: number;
  totalPages: number;
  facilityList: PermissionEntry[];
}

export interface FacilityInsuranceCompany {
  isCompanyDefault: boolean;
  facility: IFacility;
}

export interface Insurance {
  id: number;
  name: string;
  isActive: boolean;
  insuranceCompanyTiers: InsuranceTier[];
  facilityInsuranceCompanies: FacilityInsuranceCompany[];
  hasMoreFacilities: boolean;
  isCompanyDefault?: boolean;
  inUse?: boolean;
}

export type Tier = {
  coverageAmount: string | number;
  premiumAmount: string | number;
};

export type InsuranceData = {
  facilityIds: number[];
  name: string;
  isCompanyDefault?: boolean;
  tiers: Tier[] | InsuranceTier[];
};

export type FormValuesInsurance = {
  facilityIds: FacilityIds[];
  name: string;
  tiers: Tier[];
};

export interface IReqInsuranceSettings {
  externalInsurance: boolean;
  declineInsurance: boolean;
}
export interface IInsuranceSettings {
  facility: IReqInsuranceSettings;
  defaultInsuranceData?: boolean | null;
}
