import { PhoneNumber } from '@/types/data-types/phone-number';
import { AddressErrors, Values } from '@/types/data-types/reservations';
import { FieldErrors } from 'react-hook-form';

export const isTenantInformationValid = (
  values: Values,
  errors: FieldErrors,
) => {
  const isBusinesAccount =
    (!!values.isBusinesAccount && !!values.businessName) ||
    !values.isBusinesAccount;

  return (
    isBusinesAccount &&
    !!values.firstName &&
    !!values.lastName &&
    !!values.email &&
    !!values.facilityAddress?.every((address: AddressErrors) =>
      address ? address?.streetAddress?.trim() !== '' : false,
    ) &&
    !!values.phoneNumbers?.every(
      (phone: PhoneNumber) =>
        phone?.phoneNumber?.trim() !== '' && phone?.phoneCountryCode !== null,
    ) &&
    !errors?.firstName &&
    !errors?.lastName &&
    !errors?.email &&
    !errors?.phoneNumbers &&
    !errors?.facilityAddress
  );
};

export const isUnitAndMerchandiseValid = (
  values: Values,
  errors: FieldErrors,
) => {
  return (
    values.unitId &&
    values.moveInDate &&
    values.packageType &&
    !errors?.packageType &&
    !errors?.moveInDate &&
    !errors?.unitId
  );
};

export const isStoredItemsDetailsValid = (
  values: Values,
  errors: FieldErrors,
) => {
  return !!values?.lienHolders
    ? !errors?.lienHolders
    : true &&
        (!values?.vehicle?.length ||
          (!!values?.vehicle?.every(
            (value) =>
              value?.make?.trim() !== '' && value?.model?.trim() !== '',
          ) &&
            !errors?.vehicle));
};

export const isContactsValid = (values: Values, errors: FieldErrors) => {
  const validContact =
    values.contact?.length == 1 &&
    !values.contact[0].firstName &&
    !values.contact[0].lastName &&
    !values.contact[0].email &&
    values.contact[0].phoneNumbers?.length == 1 &&
    (values.contact[0].phoneNumbers[0].phoneNumber?.length == 2 ||
      !values.contact[0].phoneNumbers[0].phoneNumber) &&
    !values.contact[0].addresses?.[0]?.streetAddress;

  if (validContact) return true;

  const contactError =
    Array.isArray(errors?.contact) &&
    errors?.contact?.some((error) => {
      return error?.email || error?.phoneNumbers || error?.addresses;
    });

  return (
    !contactError &&
    values?.contact?.every(
      (value) =>
        !!value?.firstName &&
        !!value?.lastName &&
        (!!value?.email ||
          !!value?.phoneNumbers?.every((p) => p.phoneNumber?.length == 18) ||
          !!value?.addresses?.every((p) => p.streetAddress)),
    )
  );
};

export const isPaymentValid = (values: Values, errors: FieldErrors) => {
  const isInsuranceValid =
    values.insuranceProvider === 'external' ||
    values.insuranceProvider === 'decline' ||
    (values.insuranceProvider === 'company' && !!values.insuranceCompany);

  if (errors?.payment) return false;

  const { payment } = values;
  if (!payment) return false;

  const isCardValid =
    payment.method === 'Card' && !!payment.card && !errors?.paymentMethod;

  const isCashValid =
    payment.method === 'Cash' &&
    !!payment.change &&
    Number(payment.change) >= 0;

  const isCheckValid = payment.method === 'Check' && !!payment.checkNumber;

  const isACHValid =
    payment.method === 'ACH' &&
    !!payment.accountNumber &&
    !!payment.routineNumber &&
    !!payment.name;

  return (
    (isCardValid || isCashValid || isCheckValid || isACHValid) &&
    isInsuranceValid &&
    !!payment.amount
  );
};

export const isTenantVerificationValid = (
  values: Values,
  errors: FieldErrors,
) => {
  const isValidDateOfBirth = !!values.dateOfBirth && !errors?.dateOfBirth;
  if (values.verificationType === 'Automated') {
    return !!values.automatedVerificationId && isValidDateOfBirth;
  }
  const isValidVerificationDocument = !!values.verificationDocument?.length;
  const isValidVerificationType =
    !!values.verificationType && !errors?.verificationType;

  return (
    isValidVerificationDocument && isValidDateOfBirth && isValidVerificationType
  );
};
