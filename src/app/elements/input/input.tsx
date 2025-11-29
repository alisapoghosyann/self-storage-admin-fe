'use client';
import { ChangeEvent, FC, InputHTMLAttributes, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
import { Text, TextStyle } from '../typography/text';
import {
  Controller,
  ControllerRenderProps,
  FieldValues,
} from 'react-hook-form';
import BaseInput from './base-input';
import Tooltip from '@/app/reusable/tooltip/tooltip';
import FrameIcon from '@/assets/icons/Frame.svg';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string | ReactNode;
  placeholder?: string;
  value?: string | number;
  onChange?: (
    event: ChangeEvent<HTMLInputElement>,
    field?: ControllerRenderProps<FieldValues, string>,
  ) => void;
  error?: string;
  id: string;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  suffixIconClassName?: string;
  errorClassName?: string;
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
  isRequired?: boolean;
  warning?: string;
  warningClassName?: string;
  withController?: true;
  tooltipMessage?: string;
  defaultValue?: string;
}

const TextField: FC<TextFieldProps> = ({
  label,
  onChange,
  error,
  id,
  className = '',
  labelClassName = '',
  suffixIconClassName = '',
  errorClassName = '',
  prefixIcon,
  suffixIcon,
  isRequired,
  warning,
  warningClassName,
  withController,
  tooltipMessage,
  defaultValue = '',
  ...otherProps
}) => {
  return (
    <div className={twMerge('flex flex-col gap-1', className)}>
      {label && (
        <label htmlFor={id} className="flex items-center gap-1">
          <Text
            style={TextStyle.BodySmMedium}
            value={label}
            className={twMerge('text-gray-600', labelClassName)}
          />
          {isRequired ? <span className="text-red-600">*</span> : null}
          {tooltipMessage ? (
            <Tooltip
              message={tooltipMessage}
              tooltipClassName="w-[220px] p-3"
              textClassName="whitespace-pre-wrap"
            >
              <FrameIcon />
            </Tooltip>
          ) : null}
        </label>
      )}
      <div className="relative flex items-center">
        {prefixIcon && <div className="absolute left-4">{prefixIcon}</div>}

        {otherProps.name && withController ? (
          <Controller
            name={otherProps.name}
            defaultValue={defaultValue}
            render={({ field }) => {
              return (
                <BaseInput
                  {...field}
                  id={id}
                  onChange={(e) => {
                    const value = onChange?.(e, field);
                    field.onChange(value);
                  }}
                  error={error}
                  prefixIcon={prefixIcon}
                  suffixIcon={suffixIcon}
                  {...otherProps}
                />
              );
            }}
          />
        ) : (
          <BaseInput
            id={id}
            onChange={onChange}
            error={error}
            prefixIcon={prefixIcon}
            suffixIcon={suffixIcon}
            {...otherProps}
          />
        )}
        {suffixIcon && (
          <div
            className={twMerge(
              'absolute right-4 flex items-center justify-center',
              suffixIconClassName,
            )}
          >
            {suffixIcon}
          </div>
        )}
      </div>
      {(error || warning) && (
        <div
          className={error ? errorClassName : warning ? warningClassName : ''}
        >
          <Text
            style={TextStyle.BodySmallRegular}
            value={(error || warning) ?? ''}
            className={
              error ? 'text-red-600' : warning ? 'text-orange-600' : ''
            }
          />
        </div>
      )}
    </div>
  );
};

export default TextField;
