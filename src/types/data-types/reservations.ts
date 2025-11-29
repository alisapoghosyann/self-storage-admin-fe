import { JSX } from 'react';
import { IMerchandiseBoxes } from './merchandise';
import { PhoneNumber } from './phone-number';
import { Address } from 'cluster';
import { PermissionEntry } from '../permissions';

export type AddressErrors = {
  streetAddress?: string;
  city?: string;
  state?: string;
  postalCode?: string;
};

interface TenantInformation {
  email: string;
  firstName: string;
  lastName: string;
  phoneNumbers?: PhoneNumber[];
  facilityAddress?: AddressErrors[];
  isBusinesAccount: boolean;
  businessName?: { value: string; label: string };
  facilityIds?: { value: string };
  tenantId: string;
  rentalId?: string;
}

interface UnitAndMerchandise {
  packageName: string;
  packageType: { name: string };
  unitId: { label: string };
  moveInDate: string;
  merchandises: IMerchandiseBoxes[];
}

interface Payment {
  total: number;
  method: string;
  card: string;
  change: number;
  checkNumber: number;
  amount: number;
  routineNumber: number;
  accountNumber: number;
  name: string;
}

export interface IStoredItemsDetails {
  rentalId?: number;
  lienHolders?: string;
  vehicle?: TypeVehicle[];
  storedItemsValid?: boolean;
}

interface Contacts {
  contact: {
    firstName: string;
    lastName: string;
    email?: string;
    phoneNumbers?: PhoneNumber[];
    addresses?: { streetAddress: string }[];
    note?: string;
    accessCode?: string;
  }[];
  contactsValid: boolean;
}

export type Values = TenantInformation &
  UnitAndMerchandise &
  IStoredItemsDetails &
  Contacts & {
    rentalId: number;
    insuranceCompany: Record<string, string>;
    insuranceTier: string;
    insuranceProvider: string;
    selectedInsuranceTierValue: Record<string, string>;
    payment: Payment;
    dateOfBirth: string;
    verificationType: string;
    verificationDocument: string;
    automatedVerificationId: string | null;
  };
export type TypeVehicle = {
  make: string;
  model: string;
  vin: string;
  licensePlateNumber: string;
  licensePlateState: string;
  description: string;
};

export interface IVehicleData {
  title: string;
  hasDelete?: boolean;
  onDelete?: () => void;
  formComponent: JSX.Element;
  error: boolean;
  info: {
    title: string;
    value: string;
  }[];
}

export interface MerchandiseItem {
  merchandiseId?: number;
  id?: number;
  count: number;
}

export interface IRentalMerchandise {
  rentalId: number;
  unitId: { value: number } | number;
  moveInDate: string;
  merchandises: MerchandiseItem[];
  packageTypeId?: number;
  packageType?: {
    id: number;
  };
}

export type FormContactsValues = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumbers: PhoneNumber[];
  address: {
    country?: string | null;
    state?: string | null;
    city?: string | null;
    streetAddress: string | null;
    postalCode?: string | null;
  }[];
  note: string;
  gateAccessContactCode: string;
};

export type FormValuesReservation = {
  vehicle: TypeVehicle[];
  contact: FormContactsValues[];
};

export interface IDataForVerefication {
  tenantId: string;
  verificationType: string;
  dateOfBirth?: Date | null;
  documents?: File[] | null;
  documentsToRemove?: number[] | null;
  isForNextStep: boolean;
  facilityIds: number;
}

export interface IVereficationDocument {
  name: string;
  id: number;
  documentSize: number;
}

export interface IResponseVereficationDocumentData {
  message: string;
  newDocumentData: {
    name?: string;
    documentSize?: number;
    id?: number;
  }[];
}

export interface IModalVerificationData {
  tenantId?: string;
  email?: string;
  phoneNumber?: string;
  sendingType: string;
  verificationUrl: string;
  fullName: string;
}

export interface ReservationsResponse {
  data: unknown[];
  total: number;
  currentPage: number;
  totalPages: number;
  facilityList: PermissionEntry[];
}

interface Tenant {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: Date;
  automatedVerificationId: null;
  verificationType: string;
  businessNames: [];
  addresses: Address[];
  phoneNumbers: PhoneNumber &
    { modelName: string; modelId: number; isPrimary: null }[];
  documents: [];
}

export interface ReservationTableData {
  id: number;
  tenantId: number;
  facilityId: number;
  isBusiness: boolean;
  tenantBusinessNameId: null | number;
  storageUnit: {
    name: string;
    doorWidth?: number;
    doorHeight?: number;
  };
  scheduledMoveInDate: string | null;
  scheduledMoveOutDate: string | null;
  lienHolders: string | null;
  status: string;
  tenant: Tenant;
  verifiedDocName?: string;
  tenantBusinessNames: null;
  storedVehicles: {
    model: string;
  }[];
  tenantContacts: {
    firstName: string;
    lastName: string;
  }[];
  eSignature: {
    isCompleted?: boolean;
    eSignatureRequestId: string;
    rentalId: number;
  };
  rentalInsurance: {
    premiumAmount: number;
    coverageAmount: number;
  }[];
  rentalMerchandise: unknown[];
  contacts: Contacts[];
  updated_at: string;
  rentals: {
    scheduledMoveInDate: string;
    storageUnit: {
      name: string;
    };
  }[];
  source: string | null;
  billingCycle: string;
  autoPayDate: string;
  autoPayMethod: string;
  rate: number | null;
  nextRateChangeDate: string;
}

export interface ReservationDataResponse {
  data: ReservationTableData[];
  facilityList: PermissionEntry[];
  total: number;
  currentPage: number;
  totalPages: number;
}
