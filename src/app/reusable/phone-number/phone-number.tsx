'use client';
import FlagIcon from '@/assets/icons/flag.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import TextField from '@/app/elements/input/input';
import Tooltip from '@/app/reusable/tooltip/tooltip';
import { useFormContext } from 'react-hook-form';
import Button from '@/app/elements/button/button';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import React from 'react';
import { FacilityFormValues } from '@/types/time-slot/type';
import TrashIcon from '@/assets/icons/trash.svg';
import { twMerge } from 'tailwind-merge';
import { UserFormValues } from '@/types/data-types/users';
import DraggableIcon from '@/assets/icons/draggable-dots.svg';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';

const PhoneNumber = ({
  data,
  onTriger,
  onChange,
  isRequired = true,
}: {
  data: IPhoneNumber[];
  onTriger: () => void;
  onChange: (list: IPhoneNumber[]) => void;
  isRequired?: boolean;
}) => {
  const methods = useFormContext<FacilityFormValues | UserFormValues>();
  const { formState, trigger } = methods;
  const defaultPhoneNumbers = [
    {
      id: 1,
      phoneCountryCode: 1,
      phoneNumber: '',
      extension: null,
      SMSCapable: false,
    },
  ];

  const phoneNumbers = Array.isArray(data) ? data : defaultPhoneNumbers;
  const handleSetNumber = (value: string, index: number) => {
    const formattedNumber = value
      .replace(/\D/g, '')
      .replace(
        /^1?(\d{0,3})(\d{0,3})?(\d{0,4})?$/,
        (_, area, central, line) => {
          let formatted = '+1';
          if (area) formatted += `(${area}`;
          if (area && area.length === 3 && value.length > 6) formatted += ')';
          if (central) formatted += ` ${central}`;
          if (line) formatted += ` - ${line}`;
          return formatted;
        },
      );

    if (value.replace(/\D/g, '').length > 11) return;
    const updatedPhoneNumbers = [...phoneNumbers];
    updatedPhoneNumbers[index] = {
      id: index,
      phoneNumber: formattedNumber,
      phoneCountryCode: 1,
      extension: null,
      SMSCapable: false,
    };
    onChange(updatedPhoneNumbers);
  };

  const addPhoneNumberField = () => {
    const allNumbersValid: boolean = phoneNumbers.every(
      (pN) => pN.phoneNumber?.replace(/\D/g, '')?.length === 11,
    );

    if (!allNumbersValid) return;

    let newPhoneNumbers = [];
    if (!phoneNumbers) {
      newPhoneNumbers.push({
        id: 1,
        phoneNumber: '',
        phoneCountryCode: 1,
        extension: null,
        SMSCapable: false,
      });
    } else if (phoneNumbers[phoneNumbers.length - 1]?.phoneNumber) {
      newPhoneNumbers = [
        ...phoneNumbers,
        {
          id: phoneNumbers.length,
          phoneNumber: '',
          phoneCountryCode: 1,
          extension: null,
          SMSCapable: false,
        },
      ];
    } else {
      newPhoneNumbers = [...phoneNumbers];
    }
    onChange(newPhoneNumbers);
  };

  const onDragEnd = async (result: {
    destination: { index: number } | null;
    source: { index: number };
  }) => {
    if (!result.destination) return;
    const updatedPhoneNumbers = [...phoneNumbers];
    const [movedItem] = updatedPhoneNumbers.splice(result.source.index, 1);
    updatedPhoneNumbers.splice(result.destination.index, 0, movedItem);
    updatedPhoneNumbers.forEach((item, index) => (item.id = index));
    onChange(updatedPhoneNumbers);
    await methods.trigger('phoneNumbers');
  };

  const handleDeleteField = (index: number) => {
    const updatedPhoneNumbers = phoneNumbers.filter((_, i) => i !== index);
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
              {phoneNumbers?.map((phone, index) => (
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
                          index === 0 ? '' : 'flex w-full items-center gap-3',
                        )}
                      >
                        <div className="flex w-full items-center gap-3">
                          <DraggableIcon
                            className={twMerge(
                              formState.errors?.phoneNumbers?.[index]
                                ?.phoneNumber?.message
                                ? 'mb-4'
                                : 'mb-0',
                            )}
                          />
                          <TextField
                            onChange={(e) =>
                              handleSetNumber(e.target.value, index)
                            }
                            onBlur={() =>
                              trigger(`phoneNumbers.${index}.phoneNumber`)
                            }
                            placeholder="+1 (___) ___ - ____"
                            id={`phoneNumber-${index}`}
                            isRequired
                            className={twMerge('w-full', index !== 0 && 'mt-2')}
                            prefixIcon={<FlagIcon />}
                            value={phone.phoneNumber}
                            error={
                              formState.errors?.phoneNumbers?.[index]
                                ?.phoneNumber?.message as string
                            }
                            maxLength={18}
                          />
                        </div>

                        {index === 0 && (
                          <Tooltip
                            message="Your first phone number will be considered as primary. Please reorder to update."
                            tooltipClassName="w-[400px] text-xs -top-2 left-2 p-3"
                            tooltipArrowClassName="left-[370px]"
                          >
                            <div
                              className={twMerge(
                                'absolute right-3 w-24 rounded-[30px] bg-primary-100 px-4 py-1.5',
                                formState.errors?.phoneNumbers?.[index]
                                  ?.phoneNumber?.message
                                  ? '-top-[70px]'
                                  : '-top-[46px]',
                              )}
                            >
                              <Text
                                style={TextStyle.BodyBaseLargeMedium}
                                className="text-nowrap text-primary-600 hover:cursor-pointer"
                                value={'Primary'}
                              />
                            </div>
                          </Tooltip>
                        )}

                        {index > 0 && (
                          <TrashIcon
                            className={twMerge(
                              'h-6 w-6 cursor-pointer',
                              formState.errors?.phoneNumbers?.[index]
                                ?.phoneNumber?.message
                                ? 'mb-4'
                                : 'mt-4',
                            )}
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
};

export default PhoneNumber;
