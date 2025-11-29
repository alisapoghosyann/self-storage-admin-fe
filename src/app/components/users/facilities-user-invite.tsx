import SelectWrapper from '@/app/elements/select/select';
import { useInviteUserForm } from '@/hooks/useInviteUserForm';
import { User } from '@/types/data-types/users';
import { useFacilityStore } from '@/store/zustand/facility';
import React, { useEffect } from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import Option from '@/app/elements/select/options';
import Note from '@/app/reusable/note';

const UserFacilitiesContent = () => {
  const { control, setValue, getValues } = useFormContext();
  const { data } = useInviteUserForm();
  const { facilityData } = useFacilityStore();
  const isEditingUser = (data as User)?.id;
  const selectedFacilities = Array.isArray(getValues().chosenFacilities)
    ? getValues().chosenFacilities
    : getValues().chosenFacilities
      ? [getValues().chosenFacilities]
      : [];

  const options = facilityData
    ?.map((facility) => ({
      value: (facility?.id as number | string) || 0,
      label: facility?.name || '',
    }))
    .filter((facility) => facility.label !== 'hasMore');

  useEffect(() => {
    if (
      facilityData &&
      facilityData.length === 1 &&
      !selectedFacilities.length
    ) {
      setValue('chosenFacilities', [facilityData[0]]);
    }
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <Controller
        name="chosenFacilities"
        control={control}
        render={({ field, fieldState: { error } }) => {
          if (facilityData?.length === 1 && !isEditingUser) {
            return <Note page="User" name={facilityData[0].name} />;
          }
          return (
            <SelectWrapper
              {...field}
              options={options}
              hideSelectedOptions={false}
              isMulti
              components={{ Option }}
              closeMenuOnSelect={false}
              onChange={(selectedOptions) => {
                const uniqueOptions = Array.from(
                  new Map(
                    (Array.isArray(selectedOptions) ? selectedOptions : []).map(
                      (option) => [option.value, option],
                    ),
                  ).values(),
                );

                const selectedValues = uniqueOptions.map((selected) => ({
                  id: selected.value,
                  name: selected.label,
                }));

                field.onChange(selectedValues);
              }}
              value={options?.filter((opt) =>
                field.value?.some(
                  (selected: { id: number; name: string }) =>
                    selected.id === opt.value,
                ),
              )}
              label="Facility Name(s)"
              labelClassName="mb-2"
              classNameForMultiValue="m-0"
              classNameForValueContainer="max-w-[373px] max-h-[90px] flex items-center flex-wrap !overflow-y-auto py-0"
              controlClassname="bg-white"
              isClearable={false}
              isRequired
              error={error?.message}
            />
          );
        }}
      />
    </div>
  );
};

export default UserFacilitiesContent;
