import { PermissionEntry } from '../permissions';

export interface ICreateFilter {
  facilityIds: number[];
  name: string;
  isRequired: boolean;
  allowMultipleChoice: boolean;
  options: string[];
}

export interface IEditFilter {
  facilityIds?: number[];
  name?: string;
  isRequired?: boolean;
  allowMultipleChoice?: boolean;
  options?: string[];
}

export interface IFilterForm {
  facilityIds?: { label: string; value: number }[];
  name?: string;
  isRequired?: boolean;
  allowMultipleChoice?: boolean;
  options?: string[];
}

export interface IOption {
  id: number;
  name: string;
}

export interface IFilterFacility {
  id: number;
  facility: {
    id: number;
    name: string;
  };
}

export interface IFilterData {
  id: number;
  name: string;
  allowMultipleChoice: boolean;
  isRequired: boolean;
  filterOptions: IOption[];
  facilityFilters: IFilterFacility[];
  hasMoreFacilities: boolean;
}

export interface IGetAllFilterReq {
  data: IFilterData[];
  currentPage: number;
  totalPages: number;
  total: number;
  facilityList: PermissionEntry[];
  message?: string;
}
