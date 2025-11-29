'use client';
import {
  ActionMeta,
  GroupBase,
  InputActionMeta,
  OnChangeValue,
  components,
  OptionProps,
} from 'react-select';
import { twMerge } from 'tailwind-merge';
import { Text, TextStyle } from '../typography/text';
import {
  FetchNextPageOptions,
  InfiniteData,
  InfiniteQueryObserverResult,
} from '@tanstack/react-query';
import CreatableSelect, { CreatableProps } from 'react-select/creatable';
import CheckIcon from '@/assets/icons/check.svg';
import { ReactNode, useRef, useState } from 'react';

interface ExtendedSelectProps<T, MultiType extends boolean = false>
  extends CreatableProps<T, MultiType, GroupBase<T>> {
  isOpen?: boolean;
  controlClassname?: string;
  classNameForValueContainer?: string;
  labelClassName?: string;
  label?: string;
  isRequired?: boolean;
  prefixIcon?: ReactNode;
  error?: string;
  errorClassName?: string;
  warning?: string;
  warningClassName?: string;
  classNameForMultiValue?: string;
  classNameForMenu?: string;
  syncMenuWithOptions?: boolean;
  isForWorkingHours?: boolean;
  customHandleInputChange?: (
    newValue: string,
    actionMeta: InputActionMeta,
  ) => void;
  customHandleChange?: (
    newValue: OnChangeValue<T, MultiType>,
    actionMeta: ActionMeta<T>,
  ) => void;
  classNames?: {
    multiValue?: () => string;
    [key: string]: (() => string) | undefined;
  };
  loadMore?: (
    options?: FetchNextPageOptions,
  ) => Promise<
    InfiniteQueryObserverResult<InfiniteData<unknown, unknown>, Error>
  >;
  hasMore?: boolean;
  isRelative?: boolean;
  isDisabled?: boolean;
}

type OptionType = {
  label: string;
  value: number | string;
};

const CustomOption = (
  props: OptionProps<OptionType> & { isForWorkingHours?: boolean },
) => {
  const { data, isSelected, isForWorkingHours } = props;
  return (
    <components.Option {...props}>
      <div className="flex w-full items-center justify-between">
        <span>{data.label}</span>
        {isSelected && !isForWorkingHours && (
          <CheckIcon className="h-5 w-5 text-green-checkMark" />
        )}
      </div>
    </components.Option>
  );
};

const SelectWrapper = <
  T extends OptionType = OptionType,
  MultiType extends boolean = false,
>(
  props: ExtendedSelectProps<T, MultiType>,
) => {
  const {
    isOpen,
    controlClassname,
    classNameForValueContainer,
    label,
    id,
    labelClassName,
    isRequired,
    prefixIcon,
    error,
    errorClassName,
    warning,
    warningClassName,
    classNameForMultiValue,
    classNameForMenu,
    loadMore,
    hasMore,
    customHandleInputChange,
    customHandleChange,
    syncMenuWithOptions,
    isForWorkingHours,
    isRelative = true,
    isLoading = false,
    isDisabled,
    ...rest
  } = props;

  const handleScroll = async () => {
    if (hasMore && loadMore) {
      await loadMore();
    }
  };

  const formatTimeInput = (input: string): string => {
    const onlyNumbersAndColon = input.replace(/[^0-9:]/g, '');
    const parts = onlyNumbersAndColon.split(':');
    if (parts.length > 2) return parts[0] + ':' + parts[1]?.slice(0, 2);
    let [hours, minutes] = parts;
    if (hours.length > 2) {
      minutes = hours.slice(2) + (minutes || '');
      hours = hours.slice(0, 2);
    }

    if (parseInt(hours) > 23) {
      hours = '23';
    } else if (parseInt(hours) < 0) {
      hours = '00';
    }
    if (parseInt(minutes) > 59) {
      minutes = '59';
    } else if (parseInt(minutes) < 0) {
      minutes = '00';
    }
    return minutes !== undefined ? `${hours}:${minutes}` : hours;
  };

  const handleInputChange = (newValue: string, actionMeta: InputActionMeta) => {
    if (isForWorkingHours) {
      return formatTimeInput(newValue);
    }
    if (actionMeta.action === 'input-change') {
      return newValue.replace(/[^a-zA-Z0-9\s]/g, '');
    }

    return newValue;
  };

  const reff = useRef<null | HTMLDivElement>(null);
  const [currentPos, setCurrentPos] = useState<'top' | 'bottom'>('bottom');

  const openMenuOnTopSide = () => {
    const drawner =
      document.querySelector('.drawner-container')?.clientHeight ?? 0;
    const currentElementPosition =
      reff?.current?.getBoundingClientRect()?.top ?? 0;

    setCurrentPos(currentElementPosition + 300 > drawner ? 'top' : 'bottom');
  };

  return (
    <div id="example" className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={id}
          className={twMerge('flex items-center gap-1', labelClassName)}
        >
          <Text
            style={TextStyle.BodySmMedium}
            value={label}
            className="text-gray-600"
          />
          {isRequired ? <span className="text-red-600">*</span> : null}
        </label>
      )}
      <div ref={reff} className={isRelative ? 'relative' : ''}>
        {prefixIcon && (
          <div className="absolute left-4 top-4">{prefixIcon}</div>
        )}
        <CreatableSelect
          isLoading={isLoading}
          {...rest}
          {...(customHandleChange && { onChange: customHandleChange })}
          {...(syncMenuWithOptions && {
            menuIsOpen: !!(rest.options && rest?.options?.length),
          })}
          id={id}
          onInputChange={customHandleInputChange || handleInputChange}
          hideSelectedOptions={false}
          menuPlacement={currentPos}
          onMenuOpen={openMenuOnTopSide}
          components={{
            IndicatorSeparator: () => null,
            Option: (props) => (
              <CustomOption
                {...(props as unknown as OptionProps<OptionType>)}
              />
            ),
            ...rest.components,
          }}
          formatCreateLabel={(value) => value}
          unstyled
          isDisabled={isDisabled}
          classNames={{
            menu: () =>
              twMerge(
                'flex cursor-pointer mt-2 mb-2 transition bg-white shadow-light rounded-xl gap-2 z-[100000000000]',
                classNameForMenu,
              ),
            option: ({ isSelected }) =>
              twMerge(
                'hover:bg-primary-50 py-3 px-4 text-gray-500 text-sm/[22.4px] font-medium !cursor-pointer',
                isSelected ? 'bg-gray-50' : '',
              ),
            groupHeading: () =>
              'text-gray-400 text-xs/[22.4px] font-bold pt-[10px]',
            menuList: () => 'w-full',
            control: () =>
              twMerge(
                'rounded-xl border py-3 px-4 text-base/[22.4px] border-gray-200 font-medium',
                controlClassname ?? '',
                prefixIcon ? 'pl-[52px]' : '',
                error ? 'border-red-600' : warning ? 'border-orange-600' : '',
                isDisabled ? '!bg-gray-100 !text-gray-500' : 'text-gray-900',
              ),
            placeholder: () => 'text-gray-400 text-base/[22.4px] font-normal',
            noOptionsMessage: () =>
              'py-3 px-4 text-gray-500 text-sm/[22.4px] font-medium',
            dropdownIndicator: () =>
              twMerge('text-gray-500', isOpen ? 'rotate-180' : ''),
            multiValue: () =>
              twMerge(
                'bg-gray-50 p-2 text-xs/[19.2px] text-gray-500 font-medium rounded-xl flex items-center',
                classNameForMultiValue ?? '',
              ),
            multiValueLabel: () => 'text-gray-500',
            multiValueRemove: () => 'text-gray-500 hover:text-gray-700',
            loadingMessage: () =>
              'py-3 px-4 text-gray-500 text-sm/[22.4px] font-medium ',
            valueContainer: () =>
              twMerge('gap-[6px] py-1', classNameForValueContainer),
          }}
          onMenuScrollToBottom={handleScroll}
        />
      </div>
      {(error || warning) && (
        <div className={twMerge(errorClassName, warningClassName)}>
          <Text
            style={TextStyle.BodySmallRegular}
            value={(error as string) || (warning as string)}
            className={twMerge(
              error ? 'text-red-600' : warning ? 'text-orange-600' : '',
            )}
          />
        </div>
      )}
    </div>
  );
};

export default SelectWrapper;
