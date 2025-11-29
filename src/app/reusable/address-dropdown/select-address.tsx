import React, { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useAddresses } from '@/api/facilities/address';
import {
  GroupBase,
  OnChangeValue,
  OptionProps,
  SelectComponentsConfig,
  SingleValueProps,
} from 'react-select';
import XMarkIcon from '@/assets/icons/close.svg';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { components } from 'react-select';
import { stateAbbreviationsToNames } from './states.constant';
import SelectWrapper from '@/app/elements/select/select';
import { IAddress } from '@/types/data-types/address';
import { FacilityAddress } from '@/types/data-types/facilities';

interface Option {
  label: string;
  value: string;
  address: IAddress;
}

const SelectAddress = ({
  label,
  error,
  isMulti,
  onChange,
  onTrigger,
  name = 'facilityAddress',
  isRequired = true,
}: {
  label: string;
  error?: string;
  isMulti?: boolean;
  onChange: (value: IAddress[] | IAddress | null) => void;
  onTrigger: () => void;
  name: string;
  isRequired?: boolean;
}) => {
  const [addresses, setAddresses] = useState<FacilityAddress[][]>([]);

  const { mutateAsync } = useAddresses();
  const { control, register, getValues } = useFormContext();
  const [pendingStates, setPendingStates] = useState<Record<number, boolean>>(
    {},
  );

  const getCurrentAddressData = () => {
    const values = getValues(name);
    if (isMulti) {
      return Array.isArray(values)
        ? values
        : values
          ? [values]
          : [
              {
                streetAddress: '',
                city: '',
                state: '',
                postalCode: '',
                country: '',
              },
            ];
    } else {
      return values || undefined;
    }
  };

  const handleInputChange = (newValue: string, index: number) => {
    if (newValue.length > 3) {
      setPendingStates((prev) => ({ ...prev, [index]: true }));
      mutateAsync(newValue)
        .then((data) => {
          const result = data as { suggestions: FacilityAddress[] } | null;
          if (result) {
            setAddresses((prev) => {
              const updatedAddresses = [...prev];
              updatedAddresses[index] = result.suggestions;
              return updatedAddresses;
            });
          }
        })
        .finally(() => {
          setPendingStates((prev) => ({ ...prev, [index]: false }));
        });
    } else {
      setAddresses((prev) => {
        const updatedAddresses = [...prev];
        updatedAddresses[index] = [];
        return updatedAddresses;
      });
      setPendingStates((prev) => ({ ...prev, [index]: false }));
    }
    return newValue;
  };

  const addressData = getCurrentAddressData();

  const addressOptions = (index: number) => {
    return (
      addresses[index]?.map((address) => ({
        value: String(address.street_line) || '',
        label:
          `${address.street_line}, ${address.city} ${address.state} ${address.zipcode}` ||
          '',
        address: {
          streetAddress: address.street_line,
          city: address.city,
          state: stateAbbreviationsToNames[address.state] || address.state,
          postalCode: address.zipcode,
          country: address.city,
        },
      })) || []
    );
  };

  const customHandleChange = <T, MultiType extends boolean>(
    newValue: OnChangeValue<T, MultiType>,
    index?: number,
  ) => {
    const enteredValue = newValue as {
      value: string;
      label: string;
      address: IAddress;
    };
    if (isMulti && index !== undefined) {
      const currentAddresses = getCurrentAddressData() as IAddress[];
      const updatedAddresses = [...currentAddresses];
      updatedAddresses[index] = enteredValue.address;
      onChange(updatedAddresses);
    } else {
      onChange(enteredValue.address);
    }
    onTrigger();
  };

  const handleRemoveAddress = (index?: number) => {
    if (isMulti && index !== undefined) {
      const currentAddresses = getCurrentAddressData() as IAddress[];

      if (currentAddresses.length !== 1) {
        const updatedAddresses = currentAddresses.filter((_, i) => i !== index);
        onChange(updatedAddresses);
      } else {
        onChange(null);
      }
    } else {
      onChange(null);
    }
    onTrigger();
  };

  const handleAddAddress = () => {
    const currentAddresses = getCurrentAddressData() as IAddress[];

    const updatedAddresses = [
      ...currentAddresses,
      { streetAddress: '', city: '', state: '', postalCode: '', country: '' },
    ];
    onChange(updatedAddresses);
    onTrigger();
  };

  const CustomSingleValue: React.FC<SingleValueProps<Option>> = (props) => {
    const { innerProps, data } = props;
    const address = data?.address?.state || '';
    const setTitle = (ref: HTMLDivElement | null) => {
      if (ref) {
        ref.setAttribute(
          'data-title',
          `${data?.address?.streetAddress}, ${data?.address?.city}, ${stateAbbreviationsToNames[address] || data?.address?.state}`,
        );
      }
    };

    return (
      <components.SingleValue
        {...props}
        innerProps={{
          ...innerProps,
          ref: setTitle,
        }}
      />
    );
  };

  const CustomOption: React.FC<
    OptionProps<Option, boolean, GroupBase<Option>>
  > = ({ data, innerRef, innerProps }) => {
    const address = data.address;
    return (
      <div
        ref={innerRef}
        {...innerProps}
        title={`${address?.streetAddress}, ${address?.city}, ${address?.state}`}
        className="cursor-pointer px-4 py-3 text-sm/[22.4px] font-medium text-gray-500 hover:bg-primary-50"
      >
        {data.label}
      </div>
    );
  };
  const customComponents: Partial<
    SelectComponentsConfig<Option, boolean, GroupBase<Option>>
  > = {
    SingleValue: CustomSingleValue,
    Option: CustomOption,
    DropdownIndicator: null,
  };

  return (
    <div className="relative flex flex-col">
      <label className="flex items-center">
        <Text
          style={TextStyle.BodySmMedium}
          value={label}
          className="text-gray-600"
        />
        {isRequired && <span className="text-red-600">*</span>}
      </label>

      {isMulti ? (
        (addressData as IAddress[]).map((address, index) => (
          <div key={index} className="">
            {address?.streetAddress ? (
              <div className="mb-3 flex h-14 rounded-xl border bg-white px-3 py-3">
                <div className="flex w-full justify-between rounded-xl">
                  <div className="flex w-[90%] items-center truncate px-1 text-base/[25.6px] font-medium text-gray-900">
                    {`${address.streetAddress}, ${address.city}, ${address.state}, ${address.postalCode}`}
                  </div>
                  <Button
                    variant="ghost"
                    type="button"
                    className="p-0"
                    onClick={() => handleRemoveAddress(index)}
                  >
                    <XMarkIcon
                      aria-hidden="true"
                      className="size-6 text-gray-900"
                    />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="relative my-2 mt-2 flex w-full flex-grow flex-col outline-none">
                <Controller
                  {...register(`${name}[${index}]`)}
                  control={control}
                  render={({ field }) => (
                    <SelectWrapper
                      {...field}
                      components={customComponents}
                      syncMenuWithOptions={true}
                      onChange={(value) => customHandleChange(value, index)}
                      placeholder="Search for address"
                      isRequired
                      error={error}
                      value={isMulti ? [null] : field.value}
                      options={addressOptions(index)}
                      isLoading={pendingStates[index] || false}
                      closeMenuOnSelect={false}
                      className="rounded-xl bg-white"
                      controlClassname="py-0 !min-h-[56.18px] bg-white"
                      customHandleInputChange={(value) =>
                        handleInputChange(value, index)
                      }
                      menuPlacement="top"
                      isValidNewOption={() => false}
                    />
                  )}
                />
                {isMulti && index > 0 ? (
                  <Button
                    variant="ghost"
                    type="button"
                    className="absolute right-3 top-4 p-0"
                    onClick={() => handleRemoveAddress(index)}
                  >
                    <XMarkIcon
                      aria-hidden="true"
                      className="size-6 text-gray-900"
                    />
                  </Button>
                ) : null}
              </div>
            )}
          </div>
        ))
      ) : (
        <div>
          {(addressData as IAddress)?.streetAddress ? (
            <div className="mt-2 flex h-14 rounded-xl border bg-white px-3 py-1">
              <div className="flex w-full justify-between rounded-xl">
                <div className="flex w-[90%] items-center truncate px-2 py-1 text-base/[25.6px] font-semibold text-gray-900">
                  {`${(addressData as IAddress).streetAddress}, ${(addressData as IAddress).city}, ${(addressData as IAddress).state}, ${(addressData as IAddress).postalCode}`}
                </div>
                <Button
                  variant="ghost"
                  type="button"
                  className="p-0"
                  onClick={() => handleRemoveAddress()}
                >
                  <XMarkIcon
                    aria-hidden="true"
                    className="size-6 text-gray-900"
                  />
                </Button>
              </div>
            </div>
          ) : (
            <div className="my-1 flex w-full flex-grow flex-col outline-none">
              <Controller
                {...register(`${name}`)}
                control={control}
                render={({ field }) => (
                  <SelectWrapper
                    {...field}
                    components={customComponents}
                    syncMenuWithOptions={true}
                    onChange={(value) => customHandleChange(value)}
                    placeholder="Select Address"
                    isRequired
                    value={null}
                    error={error}
                    options={addressOptions(0)}
                    isLoading={pendingStates[0] || false}
                    closeMenuOnSelect={false}
                    className="rounded-xl bg-white"
                    controlClassname="py-0 !min-h-[56.18px] bg-white"
                    customHandleInputChange={(value) =>
                      handleInputChange(value, 0)
                    }
                    isValidNewOption={() => false}
                  />
                )}
              />
            </div>
          )}
        </div>
      )}

      {isMulti && (
        <Button
          className="h-12 w-full border border-primary-600 bg-white px-8 py-3 text-sm/[22.4px] font-medium text-primary-600"
          type="button"
          onClick={handleAddAddress}
        >
          Add Address
        </Button>
      )}
    </div>
  );
};

export default SelectAddress;
