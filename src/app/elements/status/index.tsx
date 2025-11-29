import { twMerge } from 'tailwind-merge';
import React from 'react';
import { StatusVariant } from '@/types/data-types/users';

interface StatusProps {
  variant?: StatusVariant;
}

const Status: React.FC<StatusProps> = ({ variant = 'active', ...props }) => {
  const baseClasses = 'flex items-center font-medium text-xs/[19.2px]';
  let variantClasses = '';
  let variantText = '';
  let bulletColor = '';

  switch (variant) {
    case 'active':
      variantClasses = 'text-emerald-500';
      bulletColor = 'bg-emerald-500';
      variantText = 'Active';
      break;
    case 'pending':
      variantClasses = 'text-amber-500';
      bulletColor = 'bg-amber-500';
      variantText = 'Pending';
      break;
    case 'deactivated':
      variantClasses = 'text-gray-500';
      bulletColor = 'bg-gray-500';
      variantText = 'Deactivated';
      break;
  }

  return (
    <div className={twMerge(baseClasses, variantClasses)} {...props}>
      <div className={twMerge('mr-2 size-1.5 rounded-full', bulletColor)}></div>
      <span>{variantText}</span>
    </div>
  );
};

export default Status;
