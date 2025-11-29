import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import CalendarIcon from '@/assets/icons/calendar.svg';
import { Text, TextStyle } from '../typography/text';
import { twMerge } from 'tailwind-merge';
import { useRef, useState } from 'react';
import VectorRight from '@/assets/icons/vector-right.svg';
import VectorLeft from '@/assets/icons/vector-left.svg';
import VectorDown from '@/assets/icons/vector-down.svg';
import Button from '../button/button';
import { months } from '@/constants/data/monts';

interface ISelectDate {
  id: string;
  onChange: (date: Date | null) => void;
  date: Date | null;
  isRequired?: boolean;
  placeholder?: string;
  label?: string;
  labelClassName?: string;
  setIsdatepickerOpen?: (isOpen: boolean) => void;
  mode?: 'dob' | 'future';
  minDate?: Date;
  maxDate?: Date;
  dateClassName?: string;
  inputClassName?: string;
}

const maxDobDate = new Date();
maxDobDate.setFullYear(maxDobDate.getFullYear() - 18);

const generateYears = (startYear: number, endYear: number) => {
  return Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => startYear + i,
  ).reverse();
};

const SelectDate = ({
  id,
  onChange,
  placeholder,
  date,
  label,
  isRequired = false,
  labelClassName,
  setIsdatepickerOpen,
  mode = 'future',
  minDate: propMinDate,
  maxDate: propMaxDate,
  dateClassName = '',
  inputClassName = '',
}: ISelectDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorow = new Date();
  tomorow.setDate(tomorow.getDate() + 1);

  const defaultDate = mode === 'dob' ? new Date(1990, 0, 1) : tomorow;
  const minDate =
    mode === 'dob' ? new Date(1930, 0, 1) : propMinDate || tomorow;
  const maxDate = mode === 'dob' ? maxDobDate : propMaxDate || undefined;

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isMonthYearOpen, setIsMonthYearOpen] = useState(false);
  const calRef = useRef<DatePicker | null>(null);
  const [currentDate, setCurrentDate] = useState<Date | null>(date || null);

  const years =
    mode === 'dob'
      ? generateYears(1930, today.getFullYear() - 18)
      : generateYears(tomorow.getFullYear(), tomorow.getFullYear() + 10);

  const handleDateChange = (newDate: Date | null) => {
    if (!newDate) {
      const defaultNewDate = mode === 'dob' ? defaultDate : tomorow;
      setCurrentDate(defaultNewDate);
      onChange(defaultNewDate);
      return;
    }

    setCurrentDate(newDate);
    onChange(newDate);
  };

  const isDateDisabled = (date: Date) => {
    if (mode === 'dob') {
      return date > maxDobDate;
    }
    return date < today;
  };
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={id} className="flex items-center gap-1">
          <Text
            style={TextStyle.BodySmMedium}
            value={label}
            className={twMerge('text-gray-600', labelClassName)}
          />
          {isRequired ? <span className="text-red-600">*</span> : null}
        </label>
      )}
      <div
        className={twMerge(
          'flex w-full items-center justify-between rounded-xl border bg-white',
          dateClassName,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <DatePicker
          ref={calRef}
          id={id}
          selected={
            typeof currentDate === 'string'
              ? new Date(currentDate)
              : currentDate
          }
          className={twMerge(
            'h-11 rounded-xl px-4 outline-none',
            inputClassName,
          )}
          onChange={handleDateChange}
          onFocus={() => {
            if (!currentDate) setCurrentDate(defaultDate);
          }}
          dateFormat="MM/dd/yyyy"
          minDate={minDate}
          maxDate={maxDate}
          placeholderText={placeholder}
          onCalendarOpen={() => {
            if (setIsdatepickerOpen) setIsdatepickerOpen(true);
            setIsCalendarOpen(true);
          }}
          onCalendarClose={() => {
            if (setIsdatepickerOpen) setIsdatepickerOpen(false);
            setIsCalendarOpen(false);
          }}
          autoComplete="off"
          shouldCloseOnSelect={false}
          renderCustomHeader={({
            decreaseMonth,
            increaseMonth,
            monthDate,
            nextMonthButtonDisabled,
            prevMonthButtonDisabled,
            changeMonth,
            changeYear,
            date,
          }) => (
            <div className="flex items-center justify-between px-6 pb-2">
              <div className="flex items-center gap-1">
                <div className="flex items-center justify-center gap-1 text-gray-900">
                  <Text
                    value={
                      date
                        ? months[date.getMonth()]
                        : months[defaultDate.getMonth()]
                    }
                    style={TextStyle.BodyBaseLargeSemibold}
                  />
                  <Text
                    value={
                      date ? date.getFullYear() : defaultDate.getFullYear()
                    }
                    style={TextStyle.BodyBaseLargeSemibold}
                  />
                </div>

                <button
                  type="button"
                  className="rounded-md p-1 text-gray-400"
                  onClick={() => setIsMonthYearOpen(!isMonthYearOpen)}
                >
                  {isMonthYearOpen ? <VectorDown /> : <VectorRight />}
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  className={twMerge(
                    'rounded-md p-2 text-gray-400 hover:text-primary-600 focus:text-primary-600 active:text-primary-600',
                    'hover:bg-gray-100',
                    prevMonthButtonDisabled &&
                      'cursor-not-allowed opacity-50 hover:bg-transparent hover:text-gray-400',
                  )}
                  onClick={decreaseMonth}
                  disabled={prevMonthButtonDisabled}
                >
                  <VectorLeft />
                </button>
                <button
                  type="button"
                  className={twMerge(
                    'rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-primary-600 focus:text-primary-600 active:text-primary-600',
                    nextMonthButtonDisabled &&
                      'cursor-not-allowed opacity-50 hover:bg-transparent hover:text-gray-400',
                  )}
                  onClick={increaseMonth}
                  disabled={nextMonthButtonDisabled}
                >
                  <VectorRight />
                </button>
              </div>

              {isMonthYearOpen && (
                <div className="absolute right-[15px] top-[60px] z-30 flex h-[314px] w-[302px] flex-col gap-2 rounded-xl border-[1px] border-gray-200 bg-white text-gray-900">
                  <div className="flex w-full items-center justify-center rounded-t-xl border-b-[1px] px-5 pb-4 pt-5 text-gray-900">
                    <Text
                      value={
                        date
                          ? months[date.getMonth()]
                          : months[defaultDate.getMonth()]
                      }
                      style={TextStyle.BodyBaseLargeSemibold}
                      className="flex-1"
                    />
                    <Text
                      value={
                        date ? date.getFullYear() : defaultDate.getFullYear()
                      }
                      style={TextStyle.BodyBaseLargeSemibold}
                      className="flex-1"
                    />
                  </div>
                  <div className="flex">
                    <div className="scrollable-list flex flex-1 flex-col gap-4 pl-5">
                      {months.map((month, index) => {
                        const isActive =
                          mode === 'future'
                            ? minDate.getFullYear() == date.getFullYear() &&
                              index < minDate.getMonth()
                            : maxDate?.getFullYear() == date.getFullYear() &&
                              index > maxDate.getMonth();

                        return (
                          <div
                            key={index}
                            onClick={() => changeMonth(index)}
                            className={
                              isActive ? 'pointer-events-none opacity-50' : ''
                            }
                          >
                            <Text
                              value={month}
                              style={TextStyle.BodySmMedium}
                              className={twMerge(
                                'flex cursor-pointer items-center justify-center rounded-lg px-[10.5px] py-[5px] hover:bg-primary-50',
                                index === monthDate.getMonth() &&
                                  'bg-primary-50',
                              )}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div className="scrollable-list flex flex-1 flex-col gap-4 pb-3 pr-5">
                      {years.map((year, index) => (
                        <div key={index} onClick={() => changeYear(year)}>
                          <Text
                            value={year}
                            style={TextStyle.BodySmMedium}
                            className={twMerge(
                              'flex cursor-pointer items-center justify-center rounded-lg px-[10.5px] py-[5px] hover:bg-primary-50',
                              year === monthDate.getFullYear() &&
                                'bg-primary-50',
                            )}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          dayClassName={(day) => {
            return twMerge(
              'hover:bg-primary-200 !rounded-full',
              day.toDateString() === today.toDateString() &&
                '!bg-transparent !text-gray-800',
              date instanceof Date &&
                day.toDateString() === date.toDateString() &&
                'border-none !rounded-full p-[10px] w-[40px] h-[40px]',
              isDateDisabled(day) && 'text-gray-300 cursor-not-allowed',
            );
          }}
        >
          <div className="absolute bottom-0 right-0 mb-3 mr-6 flex gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                if (calRef.current) {
                  calRef.current.setOpen(false);
                }
                if (setIsdatepickerOpen) setIsdatepickerOpen(false);
                setIsCalendarOpen(false);
                onChange(null);
              }}
              className="px-7 py-[13px]"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={() => {
                if (calRef.current) {
                  calRef.current.setOpen(false);
                }
                if (setIsdatepickerOpen) setIsdatepickerOpen(false);
                setIsCalendarOpen(false);
              }}
              className="px-7 py-[13px]"
            >
              Save
            </Button>
          </div>
        </DatePicker>
        <label
          htmlFor={id}
          className={twMerge(
            'flex cursor-pointer items-center p-3 text-gray-400',
            isCalendarOpen ? 'text-primary-600' : 'text-gray-400',
          )}
        >
          <CalendarIcon className="h-5 w-5" />
        </label>
      </div>
    </div>
  );
};

export default SelectDate;
