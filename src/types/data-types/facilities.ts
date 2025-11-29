export type PhoneNumber = {
  id?: number;
  phoneCountryCode?: number;
  phoneNumber?: string;
  extension?: number;
  SMSCapable?: boolean;
};

export interface FacilityResponse {
  id: number;
  name: string;
  address?: {
    country?: string;
    state?: string;
    city?: string;
    streetAddress?: string;
    postalCode?: string;
  }[];
  socialMedia: {
    name?: string;
    url?: string;
  }[];
  phoneNumbers: PhoneNumber[];
  workingHours: WorkingHours[];
  facilityLogoImageUrl: string;
  landingPageImageUrl: string;
  facilityName?: string;
  facilityLogo?: File[] | null;
  deletedAt: string | null;
  addressId: number;
  facilityWebsites?: {
    website: { url: string };
  }[];
  facilityAddress: {
    streetAddress: string;
    city?: string | null;
    state?: string | null;
    postalCode?: string | null;
    country?: string | null;
  };
  url?: string[];
}

export interface FacilitiesResponseData {
  data: FacilityResponse[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export interface FacilityUnit {
  id: number;
  name: string;
}

export interface Facility {
  address?: {
    country: string;
    state: string;
    city: string;
    streetAddress: string;
    postalCode: string;
  };
  workingHours?: WorkingHours[] | undefined;
  id: number;
  name: string;
  phoneNumbers: PhoneNumber[];
  facilityLogoImageUrl: string;
  landingPageImageUrl: string;
}

export interface WorkingHours {
  id?: number;
  weekday: NonNullable<'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN'>;
  from: string;
  to: string;
  facilityId?: number;
  createdAt?: string;
  updatedAt?: string;
}
export interface FacilityUnit {
  id: number;
  name: string;
}

export interface FacilitiesResponse {
  data: Facility[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export interface FacilityData {
  name: string;
  pageSize: number;
  page: number;
  address?: string;
}

export interface CreateFacilityRequest {
  name: string;
  address: {
    country: string;
    state: string;
    city: string;
    streetAddress: string;
    postalCode: string;
  };
  socialMedia: {
    url: string[];
  }[];
  hours: {
    weekday: NonNullable<'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN'>;
    to: string;
    from: string;
  }[];
  phoneNumbers: {
    phoneNumber: string;
  }[];
  facilityLogo: File | null | undefined;
  websiteLogo: File | null | undefined;
}

export interface RequestFacilityValues {
  name?: string;
  address: string;
  social: {
    url: string;
  }[];
  hours: string;
  phoneNumbers: string;
  facilityLogo: File | null;
}

export type FacilityAddress = {
  street_line: string;
  secondary: string;
  city: string;
  state: string;
  zipcode: string;
  entries: number;
};

export type AutocompletedAddressesResponse = {
  suggestions: FacilityAddress[] | [];
};
