import CustomCheckbox from '../checkbox/checkbox';
import SelectWrapper from '@/app/elements/select/select';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Button from '@/app/elements/button/button';
import MinusIcon from '@/assets/icons/line.svg';
import AddIcon from '@/assets/icons/plus.svg';
import DeleteIcon from '@/assets/icons/subtraction.svg';
import { useFormContext } from 'react-hook-form';
import {
  FormValues,
  TimeOption,
  WorkingHoursError,
} from '@/types/time-slot/type';
import { useWorkingHours } from '@/hooks/useWorkingHours';
import { twMerge } from 'tailwind-merge';

const WorkingHoursField = ({
  value,
  onChange,
  errors,
}: {
  value: FormValues[];
  onChange: (val: FormValues[]) => void;
  errors?: WorkingHoursError;
}) => {
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const { trigger, setValue } = useFormContext();
  const { hours, addRange, removeRange, updateHour } = useWorkingHours(
    value,
    days,
  );

  const timeOptions = Array.from({ length: 24 }, (_, hourIndex) => {
    const hour = hourIndex < 10 ? `0${hourIndex}` : `${hourIndex}`;
    return Array.from({ length: 4 }, (_, minuteIndex) => {
      const minutes = minuteIndex * 15;
      const formattedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
      return {
        value: `${hour}:${formattedMinutes}`,
        label: `${hour}:${formattedMinutes}`,
      };
    });
  }).flat();

  const handleAddRange = (day: string) => {
    addRange(day);
    trigger('workingHours');
    trigger('selectedDays');
    setValue('workingHours', [...value]);
  };

  const handleRemoveRange = (day: string, rangeIndex: number) => {
    removeRange(day, rangeIndex);
    trigger('workingHours');
    trigger('selectedDays');
    setValue('workingHours', [...value]);
  };

  const handleChange = (
    day: string,
    rangeIndex: number,
    field: 'from' | 'to',
    selectedOption: TimeOption,
  ) => {
    updateHour(day, rangeIndex, field, selectedOption);
    const change = Object.keys(hours).map((key) => ({
      dayOfWeek: key as NonNullable<
        'SUN' | 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT'
      >,
      openingHours: hours[key].map(({ from, to }) => ({
        from: from.value || '',
        to: to.value || '',
      })),
    }));
    onChange([...change]);
    trigger('workingHours');
    trigger('selectedDays');
    setValue('workingHours', [...change]);
  };

  const handleCheckboxChange = (day: string) => {
    const dayData = value.find((item) => item.dayOfWeek === day);
    if (dayData && dayData?.openingHours.length > 0) {
      removeRange(day, 0, true);
    } else {
      handleAddRange(day);
    }
  };

  return (
    <div className="flex flex-col">
      {days.map((day, index) => {
        const dayItem = value.find((item) => item.dayOfWeek === day);
        const isOpeningHoursAvailable = !!dayItem?.openingHours?.length;

        return (
          <div
            key={day}
            className="flex items-start justify-between gap-2 border-b border-b-gray-200 py-5"
          >
            <div className="mt-4 flex w-[66px] items-center gap-2">
              <CustomCheckbox
                enabled={isOpeningHoursAvailable}
                onChange={() => handleCheckboxChange(day)}
              />
              <Button
                type="button"
                className="!hover:shadow-none bg-inherit p-0 !shadow-none focus-visible:border-none focus-visible:outline-none active:border-none"
                onClick={() => handleCheckboxChange(day)}
              >
                <Text
                  style={TextStyle.BodySmMedium}
                  className="text-gray-600 hover:cursor-pointer"
                  value={day}
                />
              </Button>
            </div>
            <div className="flex flex-1 flex-col gap-3">
              {!isOpeningHoursAvailable && (
                <div className="flex h-[46.22px] items-center">
                  <Text
                    style={TextStyle.BodySmMedium}
                    className="mt-2 text-gray-400"
                    value="Unavailable"
                  />
                </div>
              )}
              {isOpeningHoursAvailable &&
                hours[day].map((range, rangeIndex) => (
                  <div
                    key={`${day}-${rangeIndex}`}
                    className={twMerge(
                      'flex w-full flex-col justify-between gap-1',
                      rangeIndex === 0 ? '' : 'pt-1',
                    )}
                  >
                    <div className="flex justify-between gap-4">
                      <div className="flex w-[248px] items-center justify-between gap-4">
                        <SelectWrapper
                          id={`${day}-start-${rangeIndex}`}
                          components={{ DropdownIndicator: () => null }}
                          options={timeOptions}
                          value={range.from}
                          isForWorkingHours={true}
                          controlClassname="text-sm font-normal w-[100px] bg-white text-gray-900"
                          onChange={(selectedOption) =>
                            handleChange(
                              day,
                              rangeIndex,
                              'from',
                              selectedOption as TimeOption,
                            )
                          }
                        />
                        <MinusIcon />
                        <SelectWrapper
                          id={`${day}-end-${rangeIndex}`}
                          components={{ DropdownIndicator: () => null }}
                          options={timeOptions}
                          controlClassname="text-sm font-normal w-[100px] bg-white text-gray-900"
                          value={range.to}
                          isForWorkingHours={true}
                          onChange={(selectedOption) =>
                            handleChange(
                              day,
                              rangeIndex,
                              'to',
                              selectedOption as TimeOption,
                            )
                          }
                        />
                      </div>
                      <Button
                        variant="ghost"
                        type="button"
                        className="bg-inherit p-2 text-inherit hover:shadow-none focus-visible:border-0 focus-visible:outline-none active:border-0"
                        onClick={() => handleAddRange(day)}
                      >
                        <AddIcon className="hover:cursor-pointer" />
                      </Button>
                      <Button
                        variant="ghost"
                        disabled={hours[day].length <= 1}
                        onClick={() => handleRemoveRange(day, rangeIndex)}
                        className="bg-inherit p-2 text-inherit hover:shadow-none focus-visible:border-0 focus-visible:outline-none active:border-0"
                        type="button"
                      >
                        <DeleteIcon className="hover:cursor-pointer" />
                      </Button>
                    </div>
                    <div>
                      <Text
                        style={TextStyle.BodySmallRegular}
                        value={
                          errors?.workingHours?.[index]?.openingHours?.[
                            rangeIndex
                          ]?.from?.message || ''
                        }
                        className="text-red-600"
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default WorkingHoursField;
