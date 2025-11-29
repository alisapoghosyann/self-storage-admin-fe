import { PhoneNumber } from '../data-types/phone-number';

export type TimeRange = {
  from: TimeOption;
  to: TimeOption;
};

export type WorkginHour = {
  dayOfWeek: string;
  openingHours: IOpeningHours[];
};

export type TimeOption = {
  value: string;
  label: string;
};

export type FormValues = {
  dayOfWeek: NonNullable<'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN'>;
  openingHours: IOpeningHours[];
};
export type FacilityFormValues = {
  facilityAddress: {
    streetAddress?: string;
    city?: string | null;
    state?: string | null;
    postalCode?: string | null;
    country?: string | null;
  };
  facilityName?: string;
  facilityLogo?: File[] | null;
  fileName?: string;
  socialMedia: {
    url: string;
  }[];
  workingHours?: WorkginHour[];
  phoneNumbers: PhoneNumber[];
  id?: number;
  name?: string;
  facilityLogoImageUrl?: string;
  landingPageImageUrl?: string;
  address?: {
    country?: string;
    state?: string;
    city?: string;
    streetAddress?: string;
    postalCode?: string;
  }[];
};

export interface IOpeningHours {
  from: string;
  to: string;
}
export type WorkingHoursError = {
  workingHours?: {
    openingHours?: {
      from?: {
        message?: string;
      };
      to?: {
        message?: string;
      };
    }[];
  }[];
};
