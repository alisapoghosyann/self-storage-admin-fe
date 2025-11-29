import { FacilityResponse } from '@/types/data-types/facilities';
import { FacilityFormValues } from '@/types/time-slot/type';

export const createDefaultValues: FacilityFormValues = {
  facilityName: '',
  facilityAddress: {
    streetAddress: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
  },
  facilityLogo: [],
  socialMedia: [
    {
      url: '',
    },
  ],
  workingHours: [
    { dayOfWeek: 'SUN', openingHours: [] },
    { dayOfWeek: 'MON', openingHours: [] },
    { dayOfWeek: 'TUE', openingHours: [] },
    { dayOfWeek: 'WED', openingHours: [] },
    { dayOfWeek: 'THU', openingHours: [] },
    { dayOfWeek: 'FRI', openingHours: [] },
    { dayOfWeek: 'SAT', openingHours: [] },
  ],
  phoneNumbers: [
    {
      phoneCountryCode: 1,
      phoneNumber: '',
      extension: null,
      SMSCapable: false,
    },
  ],
};
export const convertFacilityData = (data: FacilityResponse) => {
  return {
    websiteUrl: data.facilityWebsites?.[0]?.website?.url ?? '',
    id: data.id,
    name: data.name,
    address: data.address || [
      {
        country: '',
        state: '',
        city: '',
        streetAddress: '',
        postalCode: '',
      },
    ],
    facilityLogoImageUrl: data.facilityLogoImageUrl || '',
    landingPageImageUrl: data.landingPageImageUrl || '',
    facilityName: data?.name,
    facilityAddress: {
      streetAddress: data?.address?.[0]?.streetAddress || '',
      city: data?.address?.[0]?.city || '',
      state: data?.address?.[0]?.state || '',
      postalCode: data?.address?.[0]?.postalCode || '',
      country: data?.address?.[0]?.country || '',
    },
    phoneNumbers: data?.phoneNumbers
      ? (data.phoneNumbers || []).map((phone) => {
          let rawNumber = phone.phoneNumber?.startsWith('+')
            ? phone.phoneNumber
            : `+${phone.phoneCountryCode}${phone.phoneNumber}`;

          rawNumber =
            '+' + rawNumber.replace(/[^\d]/g, '').replace(/^(\+)+/, '');

          const match = rawNumber.match(/^\+(\d)(\d{3})(\d{3})(\d{4})$/);
          const formattedNumber = match
            ? `+${match[1]} (${match[2]}) ${match[3]} - ${match[4]}`
            : rawNumber;

          return {
            ...phone,
            phoneNumber: formattedNumber,
          };
        })
      : [
          {
            phoneCountryCode: 1,
            phoneNumber: '',
            extension: null,
            SMSCapable: false,
          },
        ],
    socialMedia: data?.socialMedia?.map((item) => ({
      url: item.url || '',
    })) || [{ url: '' }],
    workingHours: [
      {
        dayOfWeek: 'SUN',
        openingHours:
          data?.workingHours
            ?.filter((day) => day.weekday === 'SUN')
            .map((item) => ({ from: item.from, to: item.to })) || [],
      },
      {
        dayOfWeek: 'MON',
        openingHours:
          data?.workingHours
            ?.filter((day) => day.weekday === 'MON')
            .map((item) => ({ from: item.from, to: item.to })) || [],
      },
      {
        dayOfWeek: 'TUE',
        openingHours:
          data?.workingHours
            ?.filter((day) => day.weekday === 'TUE')
            .map((item) => ({ from: item.from, to: item.to })) || [],
      },
      {
        dayOfWeek: 'WED',
        openingHours:
          data?.workingHours
            ?.filter((day) => day.weekday === 'WED')
            .map((item) => ({ from: item.from, to: item.to })) || [],
      },
      {
        dayOfWeek: 'THU',
        openingHours:
          data?.workingHours
            ?.filter((day) => day.weekday === 'THU')
            .map((item) => ({ from: item.from, to: item.to })) || [],
      },
      {
        dayOfWeek: 'FRI',
        openingHours:
          data?.workingHours
            ?.filter((day) => day.weekday === 'FRI')
            .map((item) => ({ from: item.from, to: item.to })) || [],
      },
      {
        dayOfWeek: 'SAT',
        openingHours:
          data?.workingHours
            ?.filter((day) => day.weekday === 'SAT')
            .map((item) => ({ from: item.from, to: item.to })) || [],
      },
    ],
    facilityLogo: data?.facilityLogo || [],
    webSiteLogo: [],
  };
};
