import { Controller, useFormContext, FieldValues } from 'react-hook-form';
import SelectWrapper from '@/app/elements/select/select';
import { COMMON_SELECT_PROPS } from '@/constants/common/props';
import { IFilterData } from '@/types/data-types/filters';

interface FilterFieldProps {
  filterGroup: IFilterData;
  displayLabel?: string;
}

interface FilterValue {
  value: number;
  label: string;
}

interface FormValues extends FieldValues {
  filters: {
    [key: string]: FilterValue | FilterValue[];
  };
}

const FilterField = ({ filterGroup, displayLabel }: FilterFieldProps) => {
  const {
    control,
    formState: { errors },
    watch,
    setError,
    clearErrors,
  } = useFormContext<FormValues>();

  const error = errors.filters?.[String(filterGroup.id)];
  const errorMessage =
    error?.message || (error as { value: { message: string } })?.value?.message;

  const value = watch(`filters.${filterGroup.id}`);

  const handleBlur = () => {
    if (filterGroup.isRequired) {
      const hasError = Array.isArray(value) ? value.length === 0 : !value;
      if (hasError) {
        setError(`filters.${filterGroup.id}`, {
          message: 'This filter is required',
        });
      } else {
        clearErrors(`filters.${filterGroup.id}`);
      }
    }
  };

  return (
    <Controller
      name={`filters.${filterGroup.id}`}
      control={control}
      render={({ field }) => (
        <SelectWrapper
          {...field}
          {...COMMON_SELECT_PROPS}
          isClearable={
            !filterGroup.isRequired && filterGroup.allowMultipleChoice
          }
          isMulti={filterGroup.allowMultipleChoice}
          closeMenuOnSelect={!filterGroup.allowMultipleChoice}
          placeholder={`Select ${filterGroup.name}`}
          label={displayLabel || filterGroup.name}
          isRequired={filterGroup.isRequired}
          options={filterGroup.filterOptions?.map((option) => ({
            value: option.id || 0,
            label: option.name || '',
          }))}
          onBlur={handleBlur}
          error={errorMessage}
        />
      )}
    />
  );
};

export default FilterField;
