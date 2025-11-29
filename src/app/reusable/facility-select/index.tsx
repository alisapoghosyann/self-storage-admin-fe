import SelectWrapper from '@/app/elements/select/select';
import { useEffect, useMemo } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useFacilityStore } from '@/store/zustand/facility';
import Option from '@/app/elements/select/options';
import Note from '../note';
import { FacilityMenuData } from '@/types/data-types/merchandise';
import { twMerge } from 'tailwind-merge';

const SelectFacility = ({
  page,
  isMulti = true,
  error,
  labelText,
  placeholder,
  isEdit,
  onFacilityChange,
  className = '',
}: {
  page: string;
  isMulti?: boolean;
  error?: string;
  labelText?: string;
  placeholder?: string;
  isEdit?: boolean;
  onFacilityChange?: (newFacilities: FacilityMenuData[]) => void;
  className?: string;
}) => {
  const { facilityData: facilitiesData } = useFacilityStore();
  const {
    formState: { errors },
    control,
    setValue,
    getValues,
  } = useFormContext();
  const label = isMulti ? 'Facility(ies)' : 'Facility';

  if (!facilitiesData)
    return (
      <SelectWrapper
        id="facilityIds"
        isClearable={false}
        placeholder={placeholder || 'Select ' + label}
        closeMenuOnSelect={!isMulti}
        label={labelText || label}
        components={isMulti ? { Option } : {}}
        className="rounded-xl bg-white"
        controlClassname="py-0 !min-h-[56.18px] bg-white"
        classNameForValueContainer="max-w-[373px] max-h-[90px] flex items-center flex-wrap !overflow-y-auto"
      />
    );

  const facilityIds = getValues().facilityIds;
  const selectedFacilities = Array.isArray(facilityIds)
    ? facilityIds
    : facilityIds
      ? [facilityIds]
      : [];

  const facilityOptions = useMemo(() => {
    const finalData = facilitiesData
      ? facilitiesData
          .map((facility) => ({
            label: facility?.name || '',
            value: Number(facility?.id),
          }))
          .filter((facility) => facility.label !== 'hasMore')
      : [];
    return finalData;
  }, [facilitiesData, selectedFacilities]);

  useEffect(() => {
    if (
      !isEdit &&
      facilitiesData &&
      facilitiesData?.length === 1 &&
      !selectedFacilities?.length &&
      !errors.facilityIds
    ) {
      if (isMulti) {
        setValue(
          'facilityIds',
          [
            {
              value: Number(facilitiesData[0].id),
              label: facilitiesData[0].name,
            },
          ],
          {
            shouldDirty: true,
            shouldValidate: true,
          },
        );
      } else {
        setValue(
          'facilityIds',
          {
            value: Number(facilitiesData[0].id),
            label: facilitiesData[0].name,
          },
          {
            shouldDirty: true,
            shouldValidate: true,
          },
        );
      }
    }
  }, [facilitiesData, selectedFacilities, facilityOptions]);

  return (
    <div className={twMerge('flex flex-col gap-2', className)}>
      <Controller
        name="facilityIds"
        control={control}
        render={({ field }) => {
          if (facilitiesData?.length === 1 && !isEdit) {
            return <Note page={page} name={facilitiesData[0].name} />;
          }
          const facilityError = errors.facilityIds as {
            message?: string;
            value?: { message?: string };
          };

          return (
            <SelectWrapper
              {...field}
              id="facilityIds"
              onChange={(selected) => {
                field.onChange(selected);
                onFacilityChange?.(selected);
              }}
              components={isMulti ? { Option } : {}}
              isClearable={false}
              isValidNewOption={() => false}
              hideSelectedOptions={false}
              placeholder={placeholder || 'Select ' + label}
              label={labelText || label}
              isRequired
              isMulti={isMulti}
              error={
                (facilityError?.message as string) ||
                (facilityError?.value?.message as string) ||
                error
              }
              options={facilityOptions}
              closeMenuOnSelect={!isMulti}
              className="rounded-xl bg-white"
              controlClassname="py-0 !min-h-[56.18px] bg-white"
              classNameForValueContainer="max-w-[373px] max-h-[90px] flex items-center flex-wrap !overflow-y-auto"
            />
          );
        }}
      />
    </div>
  );
};

export default SelectFacility;
