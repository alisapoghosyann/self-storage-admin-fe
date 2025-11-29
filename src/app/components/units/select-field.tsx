import {
  Controller,
  UseFormRegisterReturn,
  useFormContext,
} from 'react-hook-form';
import SelectWrapper from '@/app/elements/select/select';
import { GroupBase, OptionsOrGroups, SingleValue } from 'react-select';
import {
  FetchNextPageOptions,
  InfiniteData,
  InfiniteQueryObserverResult,
} from '@tanstack/react-query';
import { COMMON_SELECT_PROPS } from '@/constants/common/props';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { useState } from 'react';

interface SelectFieldProps {
  field: UseFormRegisterReturn<string>;
  label: string;
  placeholder: string;
  createNewField?: string;
  options: OptionsOrGroups<object, GroupBase<object>> | undefined;
  isLoading: boolean;
  loadMore?:
    | ((
        options?: FetchNextPageOptions | undefined,
      ) => Promise<
        InfiniteQueryObserverResult<InfiniteData<unknown, unknown>, Error>
      >)
    | undefined;
  error?: string;
  isRequired?: boolean;
  hasMore?: boolean;
  isMulti?: boolean;
  onCreateNew?: () => void;
  createdNewDimension?: { value: string; label: string } | null;
  closeMenuOnSelect?: boolean;
  isDisabled?: boolean;
}

interface OptionType {
  label: string;
  value: string;
}

const SelectField = ({
  field,
  label,
  placeholder,
  options,
  isLoading,
  loadMore,
  error,
  isRequired,
  hasMore,
  isMulti,
  onCreateNew,
  createNewField,
  createdNewDimension,
  closeMenuOnSelect = false,
  isDisabled,
}: SelectFieldProps) => {
  const { setValue } = useFormContext();
  const [selectedOption, setSelectedOption] = useState<{
    value: string;
    label: string;
  } | null>(createdNewDimension ?? null);

  const newOption =
    onCreateNew !== undefined
      ? {
          value: 'create-new',
          label: (
            <Text
              value={createNewField}
              style={TextStyle.BodySmSemiBold}
              className="text-primary-600"
            />
          ),
        }
      : null;

  const enhancedOptions = (() => {
    if (!options) return newOption ? [newOption] : [];

    let filteredOptions = (options as { value: string }[]).filter(
      (opt) => opt.value !== 'create-new',
    );
    if (createdNewDimension) {
      filteredOptions = filteredOptions.filter(
        (opt) => opt.value !== createdNewDimension.value,
      );
    }
    if (selectedOption) {
      filteredOptions = filteredOptions.filter(
        (opt) => opt.value !== selectedOption.value,
      );
    }
    if (selectedOption && selectedOption.value !== 'create-new') {
      filteredOptions = [selectedOption, ...filteredOptions];
    }
    if (createdNewDimension) {
      filteredOptions = [createdNewDimension, ...filteredOptions];
    }
    return newOption
      ? [...new Set([newOption, ...filteredOptions])]
      : filteredOptions;
  })();

  const customHandleChange = (option: SingleValue<OptionType>) => {
    if (option?.value === 'create-new' && onCreateNew) {
      onCreateNew();
      setValue(field.name, null);
    } else {
      setValue(field.name, option);
      setSelectedOption(option as OptionType);
    }
  };

  return (
    <Controller
      {...field}
      render={({ field }) => (
        <SelectWrapper
          {...field}
          {...COMMON_SELECT_PROPS}
          isDisabled={isDisabled}
          placeholder={placeholder}
          label={label}
          isRequired={isRequired}
          isLoading={isLoading}
          options={enhancedOptions}
          hasMore={hasMore}
          loadMore={loadMore}
          isMulti={isMulti}
          error={error}
          onChange={customHandleChange}
          closeMenuOnSelect={closeMenuOnSelect}
        />
      )}
    />
  );
};

export default SelectField;
