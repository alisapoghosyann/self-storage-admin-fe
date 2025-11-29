import TextField from '@/app/elements/input/input';
import SelectAddress from '@/app/reusable/address-dropdown';
import PhoneNumberByCountry from '@/app/reusable/phone-number/phone-number-by-country';
import { useFormContext } from 'react-hook-form';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';
import { IAddress } from '@/types/data-types/address';
import { useEffect } from 'react';
import { UserFormValues } from '@/types/data-types/users';

const ReservationFormContact = ({ index }: { index: number }) => {
  const {
    register,
    formState: { errors },
    watch,
    trigger,
    setValue,
  } = useFormContext();

  useEffect(() => {
    setValue('contactsValid', true);
  }, []);

  const currentContact = `contact[${index}]`;

  const phoneNumbers = watch(`${currentContact}.phoneNumbers`) || [
    {
      phoneCountryCode: 1,
      phoneNumber: '',
      extension: null,
      SMSCapable: false,
    },
  ];
  const handlePhoneNumberChange = (value: IPhoneNumber[]) => {
    setValue(`${currentContact}.phoneNumbers`, value);
    trigger(`${currentContact}.addresses`);
  };
  const handleChangeAddress = (value: IAddress | IAddress[] | null) => {
    setValue(`${currentContact}.addresses`, value);
    trigger(`${currentContact}.addresses`);
  };

  return (
    <div className="flex flex-col gap-4">
      <TextField
        id="firstName"
        label="First Name"
        placeholder="First Name"
        defaultValue=""
        {...register(`${currentContact}.firstName`)}
        error={
          Array.isArray(errors?.contact) &&
          errors.contact[index]?.firstName?.message
            ? errors.contact[index].firstName.message
            : undefined
        }
      />
      <TextField
        {...register(`${currentContact}.lastName`)}
        id="lastName"
        label="Last Name"
        placeholder="Last Name"
        defaultValue=""
        error={
          Array.isArray(errors?.contact) &&
          errors.contact[index]?.lastName?.message
            ? errors.contact[index].lastName.message
            : undefined
        }
      />
      <TextField
        {...register(`${currentContact}.email`)}
        id="email"
        label="Email Address"
        placeholder="Email Address"
        defaultValue=""
        error={
          Array.isArray(errors?.contact) &&
          errors.contact[index]?.email?.message
            ? errors.contact[index].email.message
            : undefined
        }
      />
      <PhoneNumberByCountry
        customKey={`${currentContact}.phoneNumbers` as keyof UserFormValues}
        data={phoneNumbers}
        onChange={handlePhoneNumberChange}
        onTriger={() => trigger(`${currentContact}.phoneNumbers`)}
        isRequired={false}
      />
      <SelectAddress
        onTrigger={() => trigger(`${currentContact}.addresses`)}
        onChange={handleChangeAddress}
        label="Address"
        name={`${currentContact}.addresses`}
        isMulti
        isRequired={false}
      />
      <TextField
        id="note"
        label="Note"
        defaultValue=""
        placeholder="Work, Employee, Mother, etc."
        {...register(`${currentContact}.note`)}
        error={
          Array.isArray(errors?.contact) && errors.contact[index]?.note?.message
            ? errors.contact[index].note.message
            : undefined
        }
      />
      <TextField
        id="accessCode"
        label="Gate Access Contact Code"
        placeholder="Gate Access Contact Code"
        {...register(`${currentContact}.accessCode`)}
        defaultValue=""
        error={
          Array.isArray(errors?.contact) &&
          errors.contact[index]?.accessCode?.message
            ? errors.contact[index].accessCode.message
            : undefined
        }
      />
    </div>
  );
};

export default ReservationFormContact;
