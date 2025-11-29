export interface TaxsResponse {
  data: TaxData[];
  total: number;
  currentPage: number;
  totalPages: number;
  facilityList: { name: string; id: number }[];
}

export interface TaxData {
  id: string;
  name: string;
  description?: string;
  rentalRate: string | null;
  merchandiseRate: string | null;
  feeRate: string | null;
  facilityList: { name: string; id: number }[];
  taxesFacilities?: { facility: { name: string } }[];
  hasMoreFacilities?: boolean;
}

export interface TaxPayload {
  name: string;
  description?: string | null;
  rentalRate: string;
  merchandiseRate: string;
  feeRate: string;
  facilityIds: number[];
}
