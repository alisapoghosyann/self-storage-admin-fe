import React from 'react';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import { useFormContext } from 'react-hook-form';

const LeftSideContentOfFacilitiesForInviteUser = () => {
  const { watch } = useFormContext();
  const chosenFacilities = watch('chosenFacilities') || [];

  return (
    <div
      className={twMerge(
        'flex max-w-[525px] flex-wrap gap-1 rounded-b-2xl bg-gray-50 px-11 pb-5',
        chosenFacilities?.length === 0 ? 'hidden' : '',
      )}
    >
      <Text
        style={TextStyle.BodyBaseLargeSemibold}
        className="rounded-lg text-gray-900"
        value="Facility(ies):"
      />
      {chosenFacilities?.map(
        (facility: { name: string; id: number }, index: number) => {
          return (
            <div key={index}>
              <Text
                style={TextStyle.BodyBaseLargeMedium}
                className="rounded-lg text-gray-600"
                value={`${facility.name}${index !== chosenFacilities.length - 1 ? ', ' : ''} `}
              />
            </div>
          );
        },
      )}
    </div>
  );
};

export default LeftSideContentOfFacilitiesForInviteUser;
