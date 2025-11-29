import { PermissionEntry } from '../permissions';
import { IAddress } from './address';
import { PhoneNumber } from './phone-number';

export interface Address {
  id: number;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  modelName: string;
  modelId: number;
}

export type TenantType = 'tenant' | 'lead' | 'new_lead';

export interface TenantInfo {
  id: number;
  firstName: string;
  lastName: string;
  age: string;
  email: string;
  phoneNumbers: PhoneNumber[];
  addresses: Address[];
  businessNames: { id: string; businessName: string }[];
  rentalId: string;
}
export interface Tenant {
  data: TenantInfo;
  rentalId: number;
  message: string;
  tenantId: number;
}

export interface TenantData {
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: null | string;
  hasMoreFacilities: boolean;
  inUse: boolean;
  phoneNumbers: {
    phoneCountryCode: string;
    phoneNumber: string;
    SMSCapable: boolean;
    extension?: string;
  }[];
  rentals: {
    id: number;
    facilityId: number;
    insuranceType: null | number;
    isBusiness: boolean;
    lienHolders: null | [];
    packageTypeId: null | number;
    status: string;
    scheduledMoveInDate: null | string;
    scheduledMoveOutDate: null | string;
    storageUnit: null | string;
    storageUnitId: null | string;
    tenantBusinessNameId: null | string;
    tenantId: number;
  }[];
  tenantFacilities: {
    createdAt: string;
    deletedAt: null | string;
    facility: {
      id: number;
      name: string;
      createdAt: string;
      declineInsurance: boolean;
      deletedAt: null | string;
      externalInsurance: boolean;
      facilityLogoImageUrl: string;
      landingPageImageUrl: string;
      updatedAt: string;
    };
    facilityId: number;
    id: number;
    status: null | string;
    tenantsId: number;
    updatedAt: string;
  }[];
}

export interface TenantDataResponse {
  currentPage: number;
  data: TenantData[];
  facilityList: PermissionEntry[];
  total: number;
  totalPages: number;
}

export interface CreateTenantRequest {
  data: {
    email?: string;
    firstName?: string;
    lastName?: string;
    phoneNumbers?: {
      phoneCountryCode?: string;
      phoneNumber?: string;
      SMSCapable?: boolean | null;
      extension?: number | null;
    }[];
    addresses?: AddressErrors[];
    isBusiness?: boolean;
    business?: {
      name?: string;
      businessNameId?: string;
    };
    facilityId?: string;
  };
  tenantId?: string;
  rentalId?: string;
  isForNextStep?: boolean;
  isFromTenant?: boolean;
}

export interface IContact {
  email?: string;
  firstName: string;
  lastName: string;
  phoneNumbers?: PhoneNumber[];
  addresses?: { streetAddress: string }[];
  allowAccess?: boolean;
  note?: string;
  accessCode?: string;
  isForNextStep?: boolean;
}
export interface CreateContactRequest {
  data: { contacts: IContact[] };
  rentalId: string;
  tenantId: string;
  facilityIds: number;
}

export interface IUnitsListForRental {
  name: string;
  status: string;
  size: string | null;
  eSignature: {
    isCompleted?: boolean;
    eSignatureRequestId: string;
    rentalId: number;
  };
  verifiedDocName?: string;
  sign?: boolean;
  movedIn: string | null;
  rentalAgreement: string | null;
  rentalNumber: string;
  rentalSource: string | null;
  billingCycle: string | null;
  autopay: string | null;
  autopayMethod: string | null;
  rate: number | null;
  nextRateChange: string | null;
  insurance: null | {
    safestor: number;
    premium: number;
  };
  contacts: {
    firstname: string;
    lastname: string;
  }[];
  lienHolders: string | null;
  storedVehicles: string | null;
  rentalId: number;
  tenantId: number;
}

export interface BackendTenantData {
  id: number;
  firstName: string | null;
  lastName: string | null;
  email: string;
  dateOfBirth: Date | null;
  automatedVerificationId: string | null;
  verificationType: string | null;
  password: string | null;
  refreshToken: string | null;
  otp: string | null;
  companyWebsiteId: number;
  phoneNumbers: PhoneNumber[];
  addresses: IAddress[];
  businessNames: { id: string; businessName: string }[];
  rentalId?: string;
  tenantFacilities: {
    facility: { id: number; name: string; facilityId: number };
  }[];
  yearsOld: string;
  verificationDocument: File[] | null;
  createdAt: string;
}
export interface IGetSignUrl {
  resultData: {
    url: string;
  };
  templateImage: string;
}

export interface TransformedTenantFormValues {
  tenantId: string | number;
  firstName: string | null;
  lastName: string | null;
  fullName: string | null;
  email: string;
  dateOfBirth: Date | null;
  yearsOld: string;
  verified: boolean;
  verificationType: string | null;
  phoneNumbers: PhoneNumber[];
  facilityAddresses?: IAddress[];
  isBusinessAccount: boolean;
  businessName: {
    label: string;
    value: string | number;
  } | null;
  isContinue: boolean;
  rentalId: string | number | null;
}
