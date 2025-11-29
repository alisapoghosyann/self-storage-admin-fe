'use client';
import TextField from '@/app/elements/input/input';
import { twMerge } from 'tailwind-merge';
import { Controller, useFormContext } from 'react-hook-form';
import { UserFormValues } from '@/types/data-types/users';
import PhoneNumberByCountry from '@/app/reusable/phone-number/phone-number-by-country';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';
import { getUserByEmail } from '@/api/users/email';
import Spinner from '@/app/reusable/spinner';
import { useState } from 'react';

interface ICrudUser {
  isEdit?: boolean;
  classNameForWrapper?: string;
}
const CrudUser = ({ classNameForWrapper, isEdit }: ICrudUser) => {
  const {
    formState: { errors },
    ...methods
  } = useFormContext<UserFormValues>();

  const email = methods.watch('email');
  const [isFetching, setIsFetching] = useState(false);

  const phoneNumbers = methods.watch('phoneNumbers') || [];
  const handlePhoneNumberChange = (value: IPhoneNumber[]) => {
    methods.setValue('phoneNumbers', value);
  };

  const handleEmailBlur = async () => {
    if (email) {
      const resp = await methods.trigger('email');

      if (!resp) {
        return;
      }
      setIsFetching(true);
      const res = await getUserByEmail({ email: email });
      if (res) {
        methods.setError('email', {
          type: 'required',
          message: 'Current User is already in entered company',
        });
      }
    } else {
      methods.setError('email', {
        type: 'required',
        message: 'Email is required',
      });
    }
    setIsFetching(false);
  };

  return (
    <div className={twMerge('h-full', classNameForWrapper)}>
      <div
        className={twMerge(
          'overflow-position flex h-[calc(100vh-200px)] flex-col gap-4 overflow-y-auto',
        )}
      >
        <Controller
          name="email"
          control={methods.control}
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value || ''}
              placeholder="Email Address"
              id="email"
              label="Email Address"
              isRequired
              disabled={isEdit}
              onBlur={async () => {
                await handleEmailBlur();
              }}
              error={errors.email?.message as string}
              inputClassName="text-gray-900 font-medium"
            />
          )}
        />
        {!isEdit && email && isFetching ? <Spinner /> : null}
        <TextField
          {...methods.register('firstName')}
          placeholder="First Name"
          id="firstName"
          label="First Name"
          isRequired
          error={errors.firstName?.message as string}
          inputClassName="text-gray-900 font-medium"
        />
        <TextField
          {...methods.register('lastName')}
          placeholder="Last Name"
          id="lastName"
          label="Last Name"
          isRequired
          error={errors.lastName?.message as string}
          inputClassName="text-gray-900 font-medium"
        />
        <TextField
          {...methods.register('jobTitle')}
          placeholder="Job Title"
          id="jobTitle"
          label="Job Title"
          isRequired
          error={errors.jobTitle?.message as string}
          inputClassName="text-gray-900 font-medium"
        />
        <PhoneNumberByCountry
          data={phoneNumbers}
          onChange={handlePhoneNumberChange}
          onTriger={() => methods.trigger('phoneNumbers')}
        />
      </div>
    </div>
  );
};

export default CrudUser;
