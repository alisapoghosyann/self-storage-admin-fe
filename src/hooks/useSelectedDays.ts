import { FormValues } from '@/types/time-slot/type';
import { useState } from 'react';

export const useSelectedDays = (data: FormValues[]) => {
  const [selectedDays, setSelectedDays] = useState(data);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) => {
      const dayData = prev.find((item) => item.dayOfWeek === day);
      if (dayData && dayData?.openingHours.length > 0) {
        dayData.openingHours = [];
      }
      return { ...prev };
    });
  };

  return { selectedDays, toggleDay };
};
