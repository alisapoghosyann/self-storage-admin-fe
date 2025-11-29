import { BackendTenantData } from '@/types/data-types/tenant';
import { IAddress } from '@/types/data-types/address';
import { PhoneNumber } from '@/types/data-types/phone-number';

export const transformTenantDataToFormValues = (data: BackendTenantData) => {
  return {
    tenantId: data?.id,
    firstName: data?.firstName,
    lastName: data?.lastName,
    fullName: `${data?.firstName ?? ''} ${data?.lastName ?? ''}`.trim(),
    email: data?.email,
    dateOfBirth: data?.dateOfBirth ?? null,
    yearsOld: data?.yearsOld ?? null,
    yearRegistered: data?.createdAt ?? null,
    verified: Boolean(data?.automatedVerificationId || data?.verificationType),
    verificationType: data?.verificationType ?? null,
    verificationDocument: data?.verificationDocument || null,
    phoneNumbers: (data?.phoneNumbers ?? []).map((phone) => ({
      phoneCountryCode: isNaN(Number(phone.phoneCountryCode))
        ? 1
        : Number(phone.phoneCountryCode),
      phoneNumber: phone.phoneNumber,
      extension: phone.extension,
      SMSCapable: phone.SMSCapable ?? false,
      id: phone.id,
    })) as PhoneNumber[],
    facilityAddress: data?.addresses.length
      ? ((data?.addresses ?? []).map((address) => ({
          streetAddress: address?.streetAddress,
          city: address?.city,
          state: address?.state,
          postalCode: address?.postalCode,
          country: address?.country,
        })) as IAddress[])
      : [{}],
    isBusinessAccount: !!data?.businessNames?.length,
    businessName: data?.businessNames?.[0]
      ? {
          label: data.businessNames[0].businessName,
          value: data.businessNames[0].id,
        }
      : null,
    isContinue: true,
    rentalId: data?.rentalId ?? null,
    facilityIds: {
      value: data?.tenantFacilities[0].facility.id,
      label: data?.tenantFacilities[0].facility.name,
    },
  };
};
