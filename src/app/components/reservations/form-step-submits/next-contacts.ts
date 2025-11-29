import { CreateContactRequest, IContact } from '@/types/data-types/tenant';
import { UseMutateAsyncFunction } from '@tanstack/react-query';
import { FieldValues } from 'react-hook-form';

interface IRequestData {
  contacts: IContact[];
}

export const handleNextForContacts = async ({
  isForNextStep,
  values,
  createContact,
}: {
  isForNextStep: boolean;
  createContact: UseMutateAsyncFunction<
    unknown,
    Error,
    CreateContactRequest,
    unknown
  >;
  values: FieldValues;
}) => {
  const contactRequestData: IContact[] = values.contact.map(
    (contacts: IContact) => {
      const mappedContact: IContact = {
        firstName: contacts.firstName,
        lastName: contacts.lastName,
        allowAccess: false,
        note: contacts.note,
        accessCode: contacts.accessCode,
        isForNextStep,
      };
      if (contacts.email?.trim() !== '') {
        mappedContact.email = contacts.email;
      }
      if (
        contacts.phoneNumbers?.every(
          (phone) => phone.phoneNumber?.trim().length === 18,
        )
      ) {
        mappedContact.phoneNumbers = contacts.phoneNumbers.map(
          ({ phoneNumber, extension, SMSCapable, phoneCountryCode }) => {
            return {
              phoneNumber,
              extension,
              SMSCapable,
              phoneCountryCode: `+${phoneCountryCode}`,
              isPrimary: false,
            };
          },
        );
      }
      if (
        contacts.addresses?.every(
          (address) =>
            address?.streetAddress && address?.streetAddress?.trim() !== '',
        )
      ) {
        mappedContact.addresses = contacts.addresses;
      }
      return mappedContact;
    },
  );

  const requestData = {
    contacts: contactRequestData,
  };

  try {
    await createContact({
      data: requestData as IRequestData,
      rentalId: values.rentalId,
      tenantId: values.tenantId,
      facilityIds: values.facilityIds?.value,
    });
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error));
  }
};
