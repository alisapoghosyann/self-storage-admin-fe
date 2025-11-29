export interface IRental {
  id: number;
  name: string;
  packageTypes: IPackageType[];
}

export interface IPackageType {
  id: number;
  name: string;
  price: number;
  unitId: number;
  isActive: boolean;
  units: IUnit[];
  filters: string[];
}

export interface IUnit {
  id: number;
  name: string;
  status: string[];
}

export interface IRentalTotal {
  unit: {
    name: string;
    moveInDate: string;
    moveOutDate: string | null;
    total: number;
  };
  merchandise: {
    id: number;
    name: string;
    price: number;
    count: number;
    total: number;
  }[];
  fees: {
    id: number;
    name: string;
    total: number;
  }[];
  insurance: {
    name: string;
    total: number;
  }[];
  taxes: number;
  totalBeforeTaxes: number;
  total: number;
}

export interface IRentalInsurance {
  rentalId: number;
  insuranceTierId?: number;
  insuranceTierType: string;
  isForNextStep: boolean;
}

export interface IUnitPriceRequest {
  rentalId: number;
  packageTypeId: number;
  moveInDate: string;
}

export interface IUnitPriceResponse {
  monthlyFeesForFirstMonth: number;
  monthlyFeesSum: number;
  proratedRent: number;
  rentRate: number;
  reservationFeesSumForFirstMonth: number;
  totalDueAtMoveIn: number;
  totalDueMonthly: number;
}
