import { FormValues, TimeOption, TimeRange } from '@/types/time-slot/type';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
export const useWorkingHours = (data: FormValues[], days: string[]) => {
  const { setValue } = useFormContext();

  const initialDataFromContext = Object.entries(data).map(([, hours]) => {
    return {
      dayOfWeek: hours.dayOfWeek,
      openingHours: hours.openingHours.map((item) => {
        return {
          from: { label: item.from, value: item.from },
          to: { label: item.to, value: item.to },
        };
      }),
    };
  });

  const [hours, setHours] = useState<Record<string, TimeRange[]>>(
    Object.fromEntries(
      days.map((day) => [
        day,
        initialDataFromContext.find((item) => item.dayOfWeek === day)
          ?.openingHours as unknown as TimeRange[],
      ]),
    ),
  );

  const setDataToContent = (
    newHours: Record<string, TimeRange[]>,
    day: string,
  ) => {
    const newData = data.map((item) => {
      if (item.dayOfWeek === day) {
        item.openingHours = newHours[day].map((item) => {
          return {
            from: item.from.value,
            to: item.to.value,
          };
        });
      }
      return item;
    });
    setValue('workingHours', [...newData]);
  };
  const addRange = (day: string) => {
    const dayRanges = hours[day] || [];

    let nextFromHour: number;
    let nextFromMinute: number;

    if (dayRanges.length === 0) {
      nextFromHour = 0;
      nextFromMinute = 0;
    } else {
      const lastRange = dayRanges[dayRanges.length - 1];
      const [lastToHour, lastToMinute] = lastRange.to.value
        .split(':')
        .map(Number);

      nextFromHour = lastToHour + 1;
      nextFromMinute = lastToMinute;

      if (nextFromHour >= 24) {
        nextFromHour = 23;
        nextFromMinute = 59;
      }
    }

    const nextFrom = `${String(nextFromHour).padStart(2, '0')}:${String(nextFromMinute).padStart(2, '0')}`;

    let nextToHour = nextFromHour + 1;
    const nextToMinute = nextFromMinute;

    if (nextToHour >= 24) {
      nextToHour = 23;
    }

    const nextTo = `${String(nextToHour).padStart(2, '0')}:${String(nextToMinute).padStart(2, '0')}`;

    if (dayRanges.length < 12) {
      const newHours = {
        ...hours,
        [day]: [
          ...dayRanges,
          {
            from: { value: nextFrom, label: nextFrom },
            to: { value: nextTo, label: nextTo },
          },
        ],
      };
      setHours(newHours);
      setDataToContent(newHours, day);
    }
  };

  const removeRange = (day: string, rangeIndex?: number, isAll?: boolean) => {
    const updatedRanges = hours[day].filter((_, index) => index !== rangeIndex);
    const newHours = {
      ...hours,
      [day]: updatedRanges.length > 0 && !isAll ? updatedRanges : [],
    };
    setHours(newHours);
    setDataToContent(newHours, day);
  };
  const updateHour = (
    day: string,
    rangeIndex: number,
    field: 'from' | 'to',
    selectedOption: TimeOption,
  ) => {
    const updatedRanges = [...hours[day]];
    updatedRanges[rangeIndex][field] = selectedOption || {
      value: '',
      label: '',
    };
    const newHours = {
      ...hours,
      [day]: updatedRanges,
    };
    setDataToContent(newHours, day);
  };
  return { hours, addRange, removeRange, updateHour };
};
