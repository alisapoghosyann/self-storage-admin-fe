import { Text, TextStyle } from '@/app/elements/typography/text';
import { ChangeEvent, ReactNode, TextareaHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

interface TextAreaFieldProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  id: string;
  className?: string;
  textareaClassName?: string;
  labelClassName?: string;
  suffixIconClassName?: string;
  errorClassName?: string;
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
  isRequired?: boolean;
  warning?: string;
  warningClassName?: string;
}

const TextArea = ({
  label,
  placeholder = '',
  value,
  onChange,
  error,
  id,
  className = '',
  textareaClassName = '',
  labelClassName = '',
  suffixIconClassName = '',
  errorClassName = '',
  prefixIcon,
  suffixIcon,
  isRequired,
  warning,
  warningClassName,
  ...otherProps
}: TextAreaFieldProps) => {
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
        </label>
      )}
      <div className="relative flex items-center">
        {prefixIcon && <div className="absolute left-4">{prefixIcon}</div>}
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={twMerge(
            'h-[104px] w-full resize-none rounded-xl border py-2 text-base/[24px] font-medium text-gray-900 placeholder:text-base/[25.6px] placeholder:font-normal placeholder:text-gray-400 focus:outline-none disabled:text-gray-500',
            prefixIcon ? 'pl-[52px]' : 'pl-4',
            suffixIcon ? 'pr-[52px]' : 'pr-4',
            textareaClassName,
            error
              ? 'border-red-600'
              : warning
                ? 'border-orange-600'
                : 'border-gray-200',
          )}
          {...otherProps}
        />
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

export default TextArea;
