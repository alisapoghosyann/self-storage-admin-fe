import React from 'react';
import { twMerge } from 'tailwind-merge';
import ErrorCross from '@/assets/icons/error-cross.svg';
import CheckIcon from '@/assets/icons/check.svg';
import { CheckVariant } from '@/types/data-types/data';

interface CheckPorops {
  variant?: CheckVariant;
  children?: React.ReactNode;
}

const Check: React.FC<CheckPorops> = ({
  variant = 'secondary',
  children,
  ...props
}) => {
  const baseClasses = 'size-5 rounded-full flex items-center justify-center';
  let variantClasses = '';
  switch (variant) {
    case 'active':
      variantClasses = 'border-primary-600 bg-primary-50 border-[1px]';
      break;
    case 'secondary':
      variantClasses = 'border-[1px] border-gray-200 bg-white';
      break;
    case 'checked':
      variantClasses = 'border-none bg-gray-200';
      break;
    case 'error':
      variantClasses = 'border-red-600 border-[1px]';
      break;

    default:
      variantClasses = 'border-[1px] border-gray-200 bg-white';
      break;
  }

  return (
    <div className={twMerge(baseClasses, variantClasses)} {...props}>
      {variant === 'checked' ? (
        <CheckIcon className="text-[#94A3B8]" />
      ) : variant === 'error' ? (
        <ErrorCross />
      ) : (
        children
      )}
    </div>
  );
};

export default Check;
