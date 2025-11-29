import { FC, InputHTMLAttributes, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string;
  error?: string;
  inputClassName?: string;
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
  warning?: string;
  maxLength?: number;
  withContoller?: true;
}

const BaseInput: FC<TextFieldProps> = ({
  placeholder = '',
  value,
  onChange,
  error,
  id,
  inputClassName = '',
  prefixIcon,
  suffixIcon,
  warning,
  maxLength,
  ...otherProps
}) => {
  return (
    <input
      type="text"
      id={id}
      value={value}
      maxLength={maxLength && maxLength}
      onChange={onChange}
      placeholder={placeholder}
      className={twMerge(
        'w-full shrink-0 rounded-xl border-[1px] py-[14.2px] text-base/[25.6px] font-medium text-gray-900 placeholder:text-base/[25.6px] placeholder:font-normal placeholder:text-gray-400 focus:outline-none disabled:text-gray-500',
        prefixIcon ? 'pl-[52px]' : 'pl-3',
        suffixIcon ? 'pr-[52px]' : 'pr-3',
        inputClassName,
        error
          ? 'border-red-600'
          : warning
            ? 'border-orange-600'
            : 'border-gray-200',
      )}
      {...otherProps}
    />
  );
};

export default BaseInput;
