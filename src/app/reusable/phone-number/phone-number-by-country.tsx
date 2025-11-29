'use client';

import { Text, TextStyle } from '@/app/elements/typography/text';
import Tooltip from '@/app/reusable/tooltip/tooltip';
import { Controller, FieldPath, useFormContext } from 'react-hook-form';
import Button from '@/app/elements/button/button';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import React, { memo, useMemo } from 'react';
import { FacilityFormValues } from '@/types/time-slot/type';
import TrashIcon from '@/assets/icons/trash.svg';
import { twMerge } from 'tailwind-merge';
import { UserFormValues } from '@/types/data-types/users';
import DraggableIcon from '@/assets/icons/draggable-dots.svg';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';
import {
  CustomOption,
  CustomSingleValue,
} from '@/app/elements/select/customOption';
import { OptionProps, SingleValue } from 'react-select';
import CreatableSelect from 'react-select/creatable';
import phoneCountryCodes, {
  phoneCountryCodesMap,
} from '@/constants/data/phone-country-codes';
import { OptionTypeWithIcon } from '@/types/data-types/data';
import { DEFAULT_PHONENUMBER } from '@/constants/data/tenant';

const PhoneNumber = memo(function <
  T extends FacilityFormValues | UserFormValues,
>({
  data,
  onTriger,
  onChange,
  isRequired = true,
  customKey = 'phoneNumbers' as FieldPath<T>,
}: {
  data: IPhoneNumber[];
  onTriger: () => void;
  onChange: (list: IPhoneNumber[]) => void;
  isRequired?: boolean;
  customKey?: FieldPath<T>;
}) {
  const methods = useFormContext<FacilityFormValues | UserFormValues>();
  const { register, control } = methods;

  const phoneNumbers =
    Array.isArray(data) && data.length ? data : DEFAULT_PHONENUMBER;

  const updateIds = (phoneNumbers: IPhoneNumber[]) => {
    return phoneNumbers.map((phone, index) => ({
      ...phone,
      id: index + 1,
    }));
  };

  const addPhoneNumberField = () => {
    let newPhoneNumbers = [...phoneNumbers];

    if (newPhoneNumbers.length === 0) {
      newPhoneNumbers = DEFAULT_PHONENUMBER;
    } else {
      newPhoneNumbers.push(...DEFAULT_PHONENUMBER);
      newPhoneNumbers = updateIds(newPhoneNumbers);
    }
    onChange(newPhoneNumbers);
  };

  const onDragEnd = (result: {
    destination: { index: number } | null;
    source: { index: number };
  }) => {
    if (!result.destination) return;
    let updatedPhoneNumbers = [...phoneNumbers];
    const [movedItem] = updatedPhoneNumbers.splice(result.source.index, 1);
    updatedPhoneNumbers.splice(result.destination.index, 0, movedItem);
    updatedPhoneNumbers = updateIds(updatedPhoneNumbers);
    onChange(updatedPhoneNumbers);
    onTriger();
  };

  const handleDeleteField = (index: number) => {
    let updatedPhoneNumbers = phoneNumbers.filter(({ id }) => {
      return id !== index + 1;
    });
    updatedPhoneNumbers = updateIds(updatedPhoneNumbers);
    onChange(updatedPhoneNumbers);
    onTriger();
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1">
        <Text
          style={TextStyle.BodySmMedium}
          className="truncate text-gray-600"
          value="Phone Number"
        />
        {isRequired && <span className="text-red-600">*</span>}
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="droppable-0" direction="vertical">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="relative w-full"
            >
              {phoneNumbers?.map((_, index) => (
                <Draggable
                  key={`phone-${index}`}
                  draggableId={`phone-${index}`}
                  index={index}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className="relative !left-auto w-full"
                    >
                      <div
                        className={twMerge(
                          index === 0
                            ? ''
                            : 'mt-2 flex w-full items-center gap-3',
                        )}
                      >
                        <div className="flex w-full items-center gap-3">
                          <DraggableIcon />
                          <div className="flex w-full items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white py-2 text-base/[25.6px] font-medium text-gray-900 placeholder:text-base/[25.6px] placeholder:font-normal placeholder:text-gray-400 focus:outline-none disabled:text-gray-500">
                            <Controller
                              {...register(
                                `${customKey}.${index}.phoneCountryCode` as FieldPath<T>,
                              )}
                              control={control}
                              render={({ field }) => {
                                const selectedCountry = useMemo(() => {
                                  if (!field.value) return null;
                                  return (
                                    phoneCountryCodesMap.get(
                                      Number(field.value),
                                    ) ?? null
                                  );
                                }, [field.value]);

                                return (
                                  <CreatableSelect
                                    {...field}
                                    value={selectedCountry}
                                    isValidNewOption={() => false}
                                    onChange={(
                                      value: SingleValue<OptionTypeWithIcon>,
                                    ) => {
                                      field.onChange(value?.value);
                                      onTriger();
                                    }}
                                    unstyled
                                    components={{
                                      IndicatorSeparator: () => null,
                                      SingleValue: (props) => (
                                        <CustomSingleValue
                                          {...(props as OptionProps)}
                                        />
                                      ),
                                      Option: (props) => (
                                        <CustomOption
                                          {...(props as OptionProps)}
                                        />
                                      ),
                                    }}
                                    classNames={{
                                      container: () => 'min-w-[110px]',
                                      menu: () =>
                                        twMerge(
                                          'cursor-pointer transition bg-white shadow-light rounded-xl z-[100000000000] mt-2 !w-[100px]',
                                        ),
                                      option: () =>
                                        'hover:bg-primary-50 py-3 px-1 !cursor-pointer',
                                      placeholder: () =>
                                        'text-gray-400 font-normal',
                                      dropdownIndicator: () => 'text-gray-500',
                                      valueContainer: () => 'pl-3',
                                    }}
                                    options={phoneCountryCodes}
                                  />
                                );
                              }}
                            />
                            <input
                              {...register(
                                `${customKey}.${index}.phoneNumber` as FieldPath<T>,
                              )}
                              id={`phoneNumber-${index}`}
                              onBlur={onTriger}
                              type="text"
                              placeholder="Phone number"
                              className="w-full bg-transparent outline-none"
                            />
                            {index === 0 && (
                              <Tooltip
                                message="Your first phone number will be considered as primary. Please reorder to update."
                                tooltipClassName="w-[400px] h-[70px] text-xs -bottom-2 right-0 p-3"
                                tooltipArrowClassName="left-[370px]"
                              >
                                <div className="mr-1 w-24 rounded-[30px] bg-primary-100 px-4 py-1.5">
                                  <Text
                                    style={TextStyle.BodyBaseLargeMedium}
                                    className="text-nowrap text-primary-600 hover:cursor-pointer"
                                    value="Primary"
                                  />
                                </div>
                              </Tooltip>
                            )}
                          </div>
                        </div>

                        {index > 0 && (
                          <TrashIcon
                            className="h-6 w-6 cursor-pointer"
                            onClick={() => handleDeleteField(index)}
                          />
                        )}
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <Button
        type="button"
        onClick={addPhoneNumberField}
        className="h-12 w-full border border-primary-600 bg-white px-8 py-3 text-sm/[22.4px] font-medium text-primary-600"
      >
        Add Phone Number
      </Button>
    </div>
  );
});

export default PhoneNumber;
