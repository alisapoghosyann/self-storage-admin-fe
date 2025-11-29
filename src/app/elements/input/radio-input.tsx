import React, { ChangeEvent, FC } from 'react';
import { twMerge } from 'tailwind-merge';
import { Text, TextStyle } from '../typography/text';
import RadioIconDeactive from '@/assets/icons/radio-deactive.svg';
import RadioIconActive from '@/assets/icons/radio-active.svg';

interface RadioInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  checked?: boolean;
  error?: string;
  id: string;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  isRequired?: boolean;
  hasError?: boolean;
}

const RadioInput: FC<RadioInputProps> = ({
  label,
  placeholder = '',
  value,
  onChange,
  checked,
  error,
  id,
  className = '',
  inputClassName = '',
  labelClassName = '',
  errorClassName = '',
  isRequired,
  hasError,
  ...otherProps
}) => {
  return (
    <div className="flex grow cursor-pointer flex-col">
      <div
        className={twMerge(
          'flex items-center justify-between gap-2 rounded-xl border-[1px] bg-white px-4 py-2',
          hasError || error ? 'border-red-600' : 'border-gray-200',
          className,
        )}
        onClick={() => {
          const inputElement = document.getElementById(id) as HTMLInputElement;
          if (inputElement) inputElement.click();
        }}
      >
        {label && (
          <label
            htmlFor={id}
            className={twMerge(
              'flex cursor-pointer items-center gap-2',
              labelClassName,
            )}
          >
            <Text
              style={TextStyle.BodySmMedium}
              value={label}
              className={twMerge('text-gray-400', labelClassName)}
            />
            {isRequired ? <span className="text-red-600">*</span> : null}
          </label>
        )}
        <div className="relative flex items-center">
          <input
            type="radio"
            id={id}
            value={value}
            checked={checked}
            onChange={onChange}
            placeholder={placeholder}
            className={twMerge('hidden', inputClassName)}
            {...otherProps}
          />
          {checked ? (
            <RadioIconActive className="size-6" />
          ) : (
            <RadioIconDeactive className="size-6" />
          )}
        </div>
      </div>
      <div>
        {error && (
          <div className={twMerge('', errorClassName)}>
            <Text
              style={TextStyle.BodySmallRegular}
              value={error}
              className="text-red-600"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default RadioInput;
