import {
  isContactsValid,
  isPaymentValid,
  isStoredItemsDetailsValid,
  isTenantInformationValid,
  isTenantVerificationValid,
  isUnitAndMerchandiseValid,
} from '@/helpers/formValidation';
import TenantInformation from './tenant-information';
import UnitSelection from './unit-selection';
import { PhoneNumber } from '@/types/data-types/phone-number';
import { formatDate } from '@/app/elements/date/format-date';
import Merchandise from './merchandise';
import { IMerchandiseBoxes } from '@/types/data-types/merchandise';
import { FieldErrors } from 'react-hook-form';
import {
  IResponseVereficationDocumentData,
  IVehicleData,
  Values,
} from '@/types/data-types/reservations';
import TenantVerefication from './tenant-verefication';
import { FormContactsValues } from '@/types/data-types/reservations';
import ReservationFormContact from './contacts';
import Insurance from './insurance';
import Payment from './payment';
import getCurrency from '@/helpers/getCurrency';

type IProvider = 'decline' | 'external' | 'company';

const provider = {
  decline: 'Decline Tenant Protection Insurance',
  external: 'Tenant has External Insurance',
  company: 'Company’s Insurance',
};

type FormDataParams = {
  values: Values;
  errors: FieldErrors;
  handleNext: (isForNextStep?: boolean) => Promise<void>;
  storedItemsDetailsForm: IVehicleData[];
  handleAddContact: () => void;
  handleDeleteContact: (index: number) => void;
  contact: FormContactsValues[];
  handleNextMerchandise: () => Promise<void>;
  handleNextVehicle: () => Promise<void>;
  handleNextVerefication: (
    isForNextStep?: boolean,
  ) => Promise<IResponseVereficationDocumentData | undefined>;
  handleNextContacts: () => Promise<void>;
  handleNextInsurance: () => void;
};

export const formData = ({
  values,
  errors,
  handleNext,
  storedItemsDetailsForm,
  handleDeleteContact,
  handleAddContact,
  contact,
  handleNextMerchandise,
  handleNextVehicle,
  handleNextVerefication,
  handleNextContacts,
  handleNextInsurance,
}: FormDataParams) => {
  const currencyValue = getCurrency();
  const data = [
    {
      title: 'Tenant Information',
      formComponent: <TenantInformation />,
      isFormValid: isTenantInformationValid(values, errors),
      info: [
        { title: 'First Name', value: values.firstName },
        { title: 'Last Name', value: values.lastName },
        { title: 'Email Address', value: values.email },
        {
          title: 'Phone Number',
          value: values.phoneNumbers?.length
            ? values.phoneNumbers
                .filter(
                  (phone: PhoneNumber) => phone.phoneNumber?.trim() !== '',
                )
                .map(
                  (phone: PhoneNumber) =>
                    `+${phone.phoneCountryCode} ${phone.phoneNumber}`,
                )
                .join(', ')
            : null,
        },
        {
          title: 'Address',
          value:
            values?.facilityAddress?.length &&
            !!values.facilityAddress?.[0]?.streetAddress
              ? values.facilityAddress
                  ?.filter((address) => address?.streetAddress?.trim() !== '')
                  .map(
                    (address) =>
                      `${address?.streetAddress}, ${address?.city}, ${address?.state}, ${address?.postalCode}`,
                  )
                  .join(', ')
              : null,
        },
        {
          title: 'Business Account Name',
          value: values.businessName ? values.businessName.label : '',
        },
      ],
      error:
        !!errors?.firstName ||
        !!errors?.lastName ||
        !!errors?.email ||
        !!errors?.phoneNumbers ||
        !!errors?.facilityAddress,
      onNext: handleNext,
    },
    {
      title: 'Unit and Merchandise',
      isFormValid: !!isUnitAndMerchandiseValid(values, errors),
      onNext: handleNextMerchandise,
      nestedContent: [
        {
          title: 'Units Selection',
          formComponent: <UnitSelection />,
          error: !!errors?.packageName || !!errors?.packageType,
          info: [
            {
              title: 'Package Name',
              value: values.packageName,
            },
            {
              title: 'Package Type',
              value: values.packageType?.name,
            },
            {
              title: 'Unit ID',
              value: values.unitId?.label,
            },
            {
              title: 'Scheduled Move-in Date',
              value: !!values.moveInDate ? formatDate(values.moveInDate) : '',
            },
          ],
        },
        {
          title: `Merchandise (${values.merchandises?.length || 0})`,
          formComponent: <Merchandise />,
          error: !!errors?.merchandises,
          info: values.merchandises?.map((box: IMerchandiseBoxes) => ({
            title: box.name,
            value: box.count,
          })),
        },
      ],
      error: !!errors?.merchandises,
    },
    {
      title: 'Stored Items’ Details',
      hasCustomAddButtonText: 'Stored Vehicles',
      isFormValid:
        isStoredItemsDetailsValid(values, errors) &&
        Boolean(values.storedItemsValid),
      nestedContent: storedItemsDetailsForm,
      error: !!errors?.lienHolders || !!errors?.vehicle,
      onNext: handleNextVehicle,
    },
    {
      title: 'Tenant Verification',
      isFormValid: isTenantVerificationValid(values, errors),
      formComponent: <TenantVerefication />,
      onNext: async (isForNextStep: boolean = true) => {
        await handleNextVerefication(isForNextStep);
        return;
      },
      error: false,
    },
    {
      title: 'Contacts',
      isFormValid:
        isContactsValid(values, errors) && Boolean(values.contactsValid),
      hasCustomAddButtonText: 'Add Another Contact Person',
      nestedContent: contact?.map((elem, index) => {
        const contactError =
          Array.isArray(errors?.contact) &&
          (errors?.contact[index]?.firstName ||
            errors?.contact[index]?.lastName ||
            errors?.contact[index]?.email ||
            errors?.contact[index]?.phoneNumber ||
            errors?.contact[index]?.address ||
            errors?.contact[index]?.gateAccessContactCode);
        return {
          title:
            index == 0
              ? 'Default Contact Person'
              : `${index + 1}nd Contact Person`,
          hasDelete: contact?.length > 1,
          onDelete: () => handleDeleteContact(index),
          formComponent: <ReservationFormContact key={index} index={index} />,
          error: contactError,
          info: [
            { title: 'First Name', value: elem?.firstName },
            { title: 'Last Name', value: elem?.lastName },
            { title: 'Email Address', value: elem?.email },
            {
              title: 'Primary Phone Number',
              value:
                elem?.phoneNumbers?.length == 1 &&
                elem?.phoneNumbers?.some(
                  (p) => p.phoneNumber && p.phoneNumber?.length > 2,
                )
                  ? elem?.phoneNumbers?.map((p) => p.phoneNumber).join(', ')
                  : '',
            },
            {
              title: 'Primary Address',
              value: elem?.address?.map((p) => p.streetAddress).join(', '),
            },
            { title: 'Note', value: elem?.note },
            {
              title: 'Gate Access Contact Code',
              value: elem?.gateAccessContactCode,
            },
          ],
        };
      }),
      error: !!errors?.contact,
      onAdd: handleAddContact,
      onNext: handleNextContacts,
    },
    {
      title: 'Payment',
      isFormValid: isPaymentValid(values, errors),
      onDelete: () => {},
      error: !!errors?.payment,
      nestedContent: [
        {
          title: 'Insurance',
          formComponent: <Insurance selectInsurance={handleNextInsurance} />,
          onDelete: () => {},
          error: !!errors?.insuranceCompany || !!errors?.insuranceTier,
          info: [
            {
              title: 'Provider',
              value: values?.insuranceProvider
                ? provider[values.insuranceProvider as IProvider]
                : '',
            },
            {
              title: 'Insurance company',
              value: values.insuranceCompany?.label,
            },
            {
              title: 'Insurance Type',
              value: values.selectedInsuranceTierValue?.label,
            },
          ],
        },
        {
          title: 'Payment Details',
          formComponent: <Payment />,
          onDelete: () => {},
          error: !!errors?.payment,
          info: [
            {
              title: 'Total',
              value: values.payment.total
                ? `${currencyValue}${Number(values.payment.total / 100).toFixed(2)}`
                : '',
            },
            {
              title: 'Payment Method',
              value: values.payment.method,
            },
            {
              title: 'Change',
              value:
                values.payment.method === 'Cash' && values.payment.change
                  ? `${currencyValue}${Number(values.payment.change).toFixed(2)}`
                  : '',
            },
            {
              title: 'Check Number',
              value:
                values.payment.method === 'Check'
                  ? values.payment.checkNumber
                  : '',
            },
            {
              title: 'Amount',
              value:
                values.payment.method === 'Check' && values.payment.amount
                  ? `${currencyValue}${Number(values.payment.amount).toFixed(2)}`
                  : '',
            },
            {
              title: 'ACH Account Number',
              value:
                values.payment.method === 'ACH'
                  ? values.payment.accountNumber
                  : '',
            },
            {
              title: 'Routing Number',
              value:
                values.payment.method === 'ACH'
                  ? values.payment.routineNumber
                  : '',
            },
            {
              title: 'Name',
              value: values.payment.method === 'ACH' ? values.payment.name : '',
            },
            {
              title: 'Amount',
              value:
                values.payment.method === 'ACH' && values.payment.amount
                  ? `${currencyValue}${Number(values.payment.amount).toFixed(2)}`
                  : '',
            },
          ],
        },
      ],
      onNext: async () => {},
    },
  ];
  return data;
};
