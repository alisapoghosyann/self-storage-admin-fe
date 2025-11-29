import TextField from '@/app/elements/input/input';
import SelectWrapper from '@/app/elements/select/select';
import { Text, TextStyle } from '@/app/elements/typography/text';
import SelectAddress from '@/app/reusable/address-dropdown';
import TabSwitcher from '@/app/reusable/toggle';
import UserDataNote from '@/app/reusable/user-data-note';
import { Controller, useFormContext } from 'react-hook-form';
import useDebounce from '@/hooks/useDebounce';
import { useGetTenantByEmail } from '@/api/tenant/email';
import Spinner from '@/app/reusable/spinner';
import { useGetTenantByPhoneNumber } from '@/api/tenant/phonenumber';
import { Tenant } from '@/types/data-types/tenant';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';
import { IAddress } from '@/types/data-types/address';
import { useReservationStore } from '@/store/zustand/reservations';
import checkEmailValidation from '@/helpers/check-email-validation';
import PhoneNumberByCountry from '@/app/reusable/phone-number/phone-number-by-country';

const TenantInformation = ({
  isFromTenantEdit,
}: {
  isFromTenantEdit?: boolean;
}) => {
  const {
    formState: { errors },
    register,
    getValues,
    control,
    setValue,
    watch,
    setError,
    clearErrors,
    trigger,
  } = useFormContext();

  const email = watch('email');
  const debouncedEmail = useDebounce(
    checkEmailValidation(email) ? email : '',
    1500,
  );
  const phoneNumber = watch('phoneNumbers');
  const tenantId = watch('tenantId');
  const isContinue = watch('isContinue');
  const debouncedPhoneNumber = useDebounce<string[]>(
    phoneNumber
      ?.filter((phone: IPhoneNumber) => phone.phoneNumber?.trim() !== '')
      ?.map((item: IPhoneNumber) =>
        item?.phoneNumber && item?.phoneCountryCode
          ? `+${item.phoneCountryCode}_${item.phoneNumber}`
          : '',
      ) || [],
    1500,
  );
  const { setIsDisabled } = useReservationStore();
  const success = (responseData: Tenant) => {
    if (responseData?.tenantId) {
      setValue('tenantId', responseData.tenantId);
      setValue('rentalId', responseData.rentalId);
    } else if (responseData?.data?.rentalId) {
      setValue('rentalId', responseData.data.rentalId);
    }
    if (!data) {
      setIsDisabled(false);
      clearErrors('email');
    } else {
      setError('email', {
        type: 'required',
        message: 'A tenant with this email is already registered.',
      });
    }
  };

  const {
    data: responseData,
    isFetching,
    isError,
  } = useGetTenantByEmail({
    email: debouncedEmail,
    facility: getValues('facilityIds'),
    success,
    onStart: () => setIsDisabled(true),
    enabled: !isFromTenantEdit,
    isFromTenant: !!getValues('rentalId'),
  });
  const successPhoneNumberCheck = (data: { [key: string]: boolean }) => {
    debouncedPhoneNumber.forEach((phone, index) => {
      const [, phoneWithoutPrefix] = phone.split('_');
      if (!isError) {
        setIsDisabled(false);
      }
      if (data[phoneWithoutPrefix]) {
        setError(`phoneNumbers.${index}.phoneNumber`, {
          type: 'manual',
          message: 'This phone number is already registered.',
        });
      } else {
        clearErrors(`phoneNumbers.${index}.phoneNumber`);
      }
    });
  };

  useGetTenantByPhoneNumber({
    phoneNumbers: debouncedPhoneNumber,
    tenantId,
    success: successPhoneNumberCheck,
    onStart: () => setIsDisabled(true),
    enabled: !isFromTenantEdit,
  });

  const data = responseData?.data;
  const isBusinesAccount: string = getValues().isBusinesAccount;
  const addressErrors = errors.facilityAddress;
  const businessNameOptions = data?.businessNames?.map((item) => ({
    label: item.businessName,
    value: item.id,
  }));
  const handlePhoneNumberChange = (value: IPhoneNumber[]) => {
    setValue('phoneNumbers', value);
  };
  const handleChangeAddress = (value: IAddress | IAddress[] | null) => {
    setValue('facilityAddress', value);
  };
  const handleEmailBlur = async () => {
    if (!isContinue && data) {
      setError('email', {
        type: 'required',
        message: 'A tenant with this email is already registered.',
      });
    } else {
      clearErrors('email');
    }
  };

  return (
    <div className="flex flex-col space-y-4 overflow-auto pr-1">
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            id="email"
            {...field}
            isRequired
            label="Email Address"
            inputClassName="px-4"
            onBlur={handleEmailBlur}
            value={field.value || ''}
            placeholder="Email Address"
            onChange={(e) => {
              field.onChange(e);
              setValue('isContinue', false);
            }}
            error={errors.email?.message as string}
          />
        )}
      />
      {isFetching ? (
        <div className="flex justify-end">
          <Spinner />
        </div>
      ) : (
        !!data &&
        !isContinue &&
        email && (
          <UserDataNote
            message="Do you want to continue the reservation for the following tenant?"
            name={data.firstName + ' ' + data.lastName}
            age={data.age}
            email={data.email}
            howManyYearsCustumer="3"
            handleCancel={() => {
              setValue('email', '');
              trigger('email');
            }}
            handleContinue={() => {
              if (data.firstName) {
                setValue('firstName', data.firstName);
                trigger('firstName');
              }
              if (data.lastName) {
                setValue('lastName', data.lastName);
                trigger('lastName');
              }
              if (data.phoneNumbers.length) {
                setValue(
                  'phoneNumbers',
                  data.phoneNumbers.map((elem) => {
                    return {
                      phoneCountryCode: isNaN(Number(elem?.phoneCountryCode))
                        ? 1
                        : Number(elem.phoneCountryCode),
                      phoneNumber: elem.phoneNumber,
                      extension: elem.extension,
                      SMSCapable: elem.SMSCapable,
                      id: elem.id,
                    };
                  }),
                );
                trigger('phoneNumbers');
              }
              setValue('isBusinesAccount', !!data.businessNames.length);
              if (data.addresses.length) {
                setValue(
                  'facilityAddress',
                  data.addresses.map((elem) => {
                    return {
                      streetAddress: elem.streetAddress,
                      city: elem.city,
                      state: elem.state,
                      postalCode: elem.postalCode,
                      country: elem.country,
                    };
                  }),
                );
                trigger('facilityAddress');
              }
              clearErrors('email');
              setValue('isContinue', true);
              setValue('tenantId', data.id);
              setIsDisabled(false);
              if (data.businessNames.length && businessNameOptions) {
                setValue('businessName', businessNameOptions[0]);
              }
            }}
          />
        )
      )}
      <TextField
        {...register('firstName')}
        inputClassName="px-4"
        id="firstName"
        isRequired
        label="First Name"
        placeholder="First Name"
        error={errors.firstName?.message as string}
      />
      <TextField
        {...register('lastName')}
        inputClassName="px-4"
        id="lastName"
        isRequired
        label="Last Name"
        placeholder="Last Name"
        error={errors.lastName?.message as string}
      />
      <PhoneNumberByCountry
        data={phoneNumber}
        onChange={handlePhoneNumberChange}
        onTriger={() => trigger('phoneNumbers')}
      />
      <div>
        <label className="flex items-center gap-1">
          <Text
            style={TextStyle.BodySmMedium}
            value="Business Account"
            className="text-gray-600"
          />
          <span className="text-red-600">*</span>
        </label>
        <div className="mb-2.5 h-[52px]">
          <Controller
            {...register('isBusinesAccount')}
            defaultValue={businessNameOptions?.[0] ?? null}
            control={control}
            render={({ field }) => (
              <TabSwitcher
                tabs={['Yes', 'No']}
                period={field.value ? 'Yes' : 'No'}
                onClick={(value) => {
                  field.onChange(value === 'Yes');
                  setValue('businessName', null);
                }}
              />
            )}
          />
        </div>
        {!!isBusinesAccount && (
          <Controller
            {...register('businessName')}
            render={({ field }) => (
              <SelectWrapper
                {...field}
                isClearable={false}
                hideSelectedOptions={false}
                options={businessNameOptions}
                controlClassname="py-0 !min-h-[56.18px] bg-white"
                placeholder="Business Name"
                error={errors.businessName?.message as string}
              />
            )}
          />
        )}
      </div>
      <SelectAddress
        name="facilityAddress"
        onTrigger={() => trigger('facilityAddress')}
        onChange={handleChangeAddress}
        label="Address"
        error={addressErrors?.message as string}
        isMulti
      />
    </div>
  );
};

export default TenantInformation;
