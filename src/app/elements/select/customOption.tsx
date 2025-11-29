import { OptionTypeWithIcon } from '@/types/data-types/data';
import { DetailedHTMLProps, HTMLAttributes, RefCallback } from 'react';
import { components, OptionProps } from 'react-select';
import { twMerge } from 'tailwind-merge';

const CustomSingleValue = (props: OptionProps) => {
  const { data, isSelected } = props as {
    data: OptionTypeWithIcon;
    isSelected: boolean;
  };
  return (
    <components.SingleValue {...props}>
      <div
        className={twMerge(
          'flex items-center gap-2.5',
          isSelected ? 'bg-gray-50' : '',
        )}
      >
        {data.flagIcon}
        {data.label}
      </div>
    </components.SingleValue>
  );
};

const CustomOption = (props: OptionProps) => {
  const { data, innerRef, innerProps } = props as {
    data: OptionTypeWithIcon;
    innerRef: RefCallback<HTMLDivElement>;
    innerProps: DetailedHTMLProps<
      HTMLAttributes<HTMLDivElement>,
      HTMLDivElement
    >;
  };
  return (
    <div
      ref={innerRef}
      {...innerProps}
      className="flex items-center gap-2.5 px-3 py-2"
    >
      <span>{data.flagIcon}</span>
      {data.label}
    </div>
  );
};

export { CustomOption, CustomSingleValue };
