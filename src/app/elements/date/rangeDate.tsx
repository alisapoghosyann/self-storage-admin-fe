'use client';

import 'react-datepicker/dist/react-datepicker.css';
import DatePicker from 'react-datepicker';
import CalendarIcon from '@/assets/icons/Calendar-svg.svg';
import { Text, TextStyle } from '../typography/text';
import { twMerge } from 'tailwind-merge';
import React, { Ref, useRef, useState } from 'react';
import VectorRight from '@/assets/icons/vector-right.svg';
import VectorLeft from '@/assets/icons/vector-left.svg';
import VectorDown from '@/assets/icons/vector-down.svg';
import Button from '../button/button';
import { months } from '@/constants/data/monts';
import { useQueryClient } from '@tanstack/react-query';
import { useSearchParams, useRouter } from 'next/navigation';
import { useFirstTransactionDate } from '@/api/transactions/first-transaction-date';

const generateYears = (startYear: number, endYear: number) => {
  return Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => startYear + i,
  ).reverse();
};

const CustomInput = React.forwardRef(
  (
    { label, onClick }: { label: string; onClick?: () => void },
    ref: Ref<HTMLButtonElement> | undefined,
  ) => (
    <button
      type="button"
      className="min-w-[180px] border-none bg-primary-50 text-start text-sm/[22.4px] font-semibold text-primary-600 outline-none"
      onClick={onClick}
      ref={ref}
    >
      {label}
    </button>
  ),
);

const SelectRangeDate = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());

  const today = new Date();
  const { data } = useFirstTransactionDate();
  const startedFromDate = data || today;

  const [dateRange, setDateRange] = useState<Date[]>([startedFromDate, today]);
  const [startDate, endDate] = dateRange;

  const queryClient = useQueryClient();
  queryClient.invalidateQueries({ queryKey: [startDate, endDate] });

  const [isMonthYearOpen, setIsMonthYearOpen] = useState(false);
  const calRef = useRef<DatePicker | null>(null);
  const years = generateYears(
    startedFromDate.getFullYear(),
    today.getFullYear(),
  );

  const formatLabel = () =>
    `${
      startDate?.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }) || ''
    } - ${
      endDate?.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }) || ''
    }`;

  return (
    <div className="flex min-w-[250px] flex-col gap-2">
      <div
        className="flex h-10 items-center justify-between gap-2 rounded-xl border bg-primary-50 px-3"
        onClick={(e) => e.stopPropagation()}
      >
        <CalendarIcon className="h-5 w-5" />
        <DatePicker
          ref={calRef}
          minDate={startedFromDate}
          maxDate={today}
          selectsRange={true}
          startDate={startDate}
          endDate={endDate}
          onChange={(update) => {
            setDateRange(update as Date[]);
          }}
          className="h-11 rounded-xl"
          autoComplete="off"
          shouldCloseOnSelect={false}
          customInput={<CustomInput label={formatLabel()} />}
          dayClassName={() => 'hover:bg-primary-200 !rounded-full'}
          renderCustomHeader={({
            decreaseMonth,
            increaseMonth,
            monthDate,
            nextMonthButtonDisabled,
            prevMonthButtonDisabled,
            changeMonth,
            changeYear,
          }) => (
            <div className="flex items-center justify-between px-6 pb-2">
              <div className="flex items-center gap-1">
                <div className="flex items-center justify-center gap-1">
                  <Text
                    value={monthDate.toLocaleDateString('en-US', {
                      month: 'long',
                    })}
                    style={TextStyle.BodyBaseLargeSemibold}
                  />
                  <Text
                    value={monthDate.toLocaleDateString('en-US', {
                      year: 'numeric',
                    })}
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
                      'opacity-50 hover:bg-transparent hover:text-gray-400',
                  )}
                  onClick={decreaseMonth}
                  disabled={prevMonthButtonDisabled}
                >
                  <VectorLeft />
                </button>
                <button
                  type="button"
                  className={twMerge(
                    'rounded-md p-2 text-gray-400 hover:text-primary-600 focus:text-primary-600 active:text-primary-600',
                    nextMonthButtonDisabled &&
                      'opacity-50 hover:bg-transparent hover:text-gray-400',
                  )}
                  onClick={increaseMonth}
                  disabled={nextMonthButtonDisabled}
                >
                  <VectorRight />
                </button>
              </div>

              {isMonthYearOpen && (
                <div className="absolute right-[15px] top-[60px] z-30 flex h-[314px] w-[302px] flex-col gap-2 rounded-xl border-[1px] border-gray-200 bg-white">
                  <div className="flex w-full items-center justify-center rounded-t-xl border-b-[1px] px-5 pb-4 pt-5 text-gray-900">
                    <Text
                      value={monthDate.toLocaleDateString('en-US', {
                        month: 'long',
                      })}
                      style={TextStyle.BodyBaseLargeSemibold}
                      className="flex-1"
                    />
                    <Text
                      value={monthDate.toLocaleDateString('en-US', {
                        year: 'numeric',
                      })}
                      style={TextStyle.BodyBaseLargeSemibold}
                      className="flex-1"
                    />
                  </div>
                  <div className="flex">
                    <div className="scrollable-list flex flex-1 flex-col gap-4 pl-5">
                      {months.map((month, index) => {
                        const isActive =
                          startedFromDate.getMonth() <= index &&
                          index <= today.getMonth();

                        return (
                          <div
                            key={index}
                            onClick={() => changeMonth(index)}
                            className={
                              isActive ? '' : 'pointer-events-none opacity-50'
                            }
                          >
                            <Text
                              value={month}
                              style={TextStyle.BodySmMedium}
                              className={twMerge(
                                'flex cursor-pointer items-center justify-center rounded-lg px-[10.5px] py-[5px] hover:bg-primary-50',
                                index === monthDate.getMonth()
                                  ? 'bg-primary-50'
                                  : '',
                              )}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div className="scrollable-list flex flex-1 flex-col gap-4 pb-3 pr-5">
                      {years.map((year) => (
                        <div key={year} onClick={() => changeYear(year)}>
                          <Text
                            value={year}
                            style={TextStyle.BodySmMedium}
                            className={twMerge(
                              'flex cursor-pointer items-center justify-center rounded-lg px-[10.5px] py-[5px] hover:bg-primary-50',
                              year === monthDate.getFullYear()
                                ? 'bg-primary-50'
                                : '',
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
        >
          <div className="absolute bottom-0 right-0 mb-3 mr-6 flex gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                if (calRef.current) {
                  setDateRange([startedFromDate, today]);
                  params.delete('startDate');
                  params.delete('endDate');
                  router.push(`?${params.toString()}`);
                  calRef.current.setOpen(false);
                }
              }}
              className="px-7 py-[13px]"
            >
              Reset
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={() => {
                if (calRef.current && startDate && endDate) {
                  params.set(
                    'startDate',
                    `${startDate.getFullYear()}-${
                      startDate.getMonth() + 1
                    }-${startDate.getDate()}`,
                  );
                  params.set(
                    'endDate',
                    `${endDate.getFullYear()}-${
                      endDate.getMonth() + 1
                    }-${endDate.getDate()}`,
                  );
                  router.push(`?${params.toString()}`);
                  calRef.current.setOpen(false);
                }
              }}
              className="px-7 py-[13px]"
            >
              Submit
            </Button>
          </div>
        </DatePicker>
      </div>
    </div>
  );
};

export default SelectRangeDate;
