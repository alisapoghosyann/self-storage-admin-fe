import React from 'react';
import CustomCheckbox from '@/app/reusable/checkbox/checkbox';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { FieldError } from 'react-hook-form';

interface FacilityWarningCheckboxProps {
  unauthorizedFacilities: { name: string; label?: string }[];
  onCheckboxChange: (enabled: boolean) => void;
  checkboxEnabled: boolean;
  error?: FieldError;
}

const FacilityWarningCheckbox: React.FC<FacilityWarningCheckboxProps> = ({
  unauthorizedFacilities,
  onCheckboxChange,
  checkboxEnabled,
  error,
}) => {
  if (unauthorizedFacilities.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <div className="mt-2 flex gap-2">
        <CustomCheckbox
          enabled={checkboxEnabled}
          onChange={() => onCheckboxChange(!checkboxEnabled)}
          className="min-h-6 min-w-6"
        />
        <div className="flex max-w-[485px] flex-col gap-1">
          <div className="flex gap-1">
            <span className="text-sm text-gray-600">
              <span className="text-orange-600">Warning: </span>
              <span className="font-medium">
                {unauthorizedFacilities
                  .map((elem) => elem?.name || elem?.label)
                  .join(', ')}{' '}
              </span>
              facilities will be affected by any updates you make.
            </span>
          </div>
        </div>
      </div>
      <Text
        style={TextStyle.BodySmallRegular}
        value={error?.message as string}
        className="text-red-600"
      />
    </div>
  );
};

export default FacilityWarningCheckbox;
