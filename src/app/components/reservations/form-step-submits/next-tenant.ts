import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';
import { Values } from '@/types/data-types/reservations';
import { CreateTenantRequest } from '@/types/data-types/tenant';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { FieldValues, UseFormSetValue } from 'react-hook-form';
import { toast } from 'react-toastify';

export const handleNext = async ({
  isForNextStep,
  values,
  createTenant,
  setValue,
}: {
  isForNextStep: boolean;
  createTenant: UseMutateAsyncFunction<
    CreateTenantRequest,
    Error,
    CreateTenantRequest,
    unknown
  >;
  values: Values;
  setValue?: UseFormSetValue<FieldValues>;
}) => {
  if (!values.tenantId && setValue) return;
  const requestData = {
    email: values.email,
    firstName: values.firstName,
    lastName: values.lastName,
    phoneNumbers: values.phoneNumbers
      ?.filter((phone: IPhoneNumber) => phone.phoneNumber?.trim() !== '')
      .map((phone: IPhoneNumber) => ({
        phoneCountryCode: String(phone.phoneCountryCode),
        phoneNumber: phone.phoneNumber,
        SMSCapable: phone.SMSCapable,
        extension: phone.extension,
      })),
    addresses: values.facilityAddress?.filter(
      (address) => address?.streetAddress,
    ),
    isBusiness: !!values.isBusinesAccount,
    business:
      values.isBusinesAccount && values.businessName
        ? {
            name: values.businessName?.label,
            businessNameId:
              values?.businessName?.value !== values?.businessName?.value
                ? values?.businessName?.value
                : undefined,
          }
        : undefined,
    facilityId: values?.facilityIds?.value,
  };

  const filteredData = Object.fromEntries(
    Object.entries(requestData).filter(([_, value]) => {
      if (typeof value === 'string') {
        return value !== '';
      } else if (Array.isArray(value)) {
        return value.length > 0;
      }
      return value != null;
    }),
  );

  const dataLength = Object.keys(filteredData).length;
  if (dataLength === 0 || (dataLength === 1 && 'rentalId' in filteredData)) {
    return;
  }
  try {
    const data = await createTenant({
      data: filteredData,
      tenantId: values.tenantId,
      rentalId: values.rentalId,
      isForNextStep,
    });

    if (setValue) {
      setValue('rentalId', data.rentalId);
    }
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';
    toast.error(errorMessage as string);

    throw new Error(errorMessage);
  }
};
