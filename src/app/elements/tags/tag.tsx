import { twMerge } from 'tailwind-merge';
import React from 'react';

type TagVariant = 'primary' | 'secondary' | 'ghost';

interface TagProps extends React.HtmlHTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: TagVariant;
}

const Tag: React.FC<TagProps> = ({
  children,
  variant = 'primary',
  className,
  ...props
}) => {
  const baseClasses = 'px-3 py-2 font-medium text-sm rounded-lg';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses =
        'bg-primary-50 text-primary-600 rounded-lg hover:cursor-pointer';
      break;
    case 'secondary':
      variantClasses = 'bg-primary-50 text-primary-600 rounded-lg';
      break;
    default:
      variantClasses = 'bg-primary-50 text-primary-600 rounded-lg';
      break;
  }

  return (
    <div
      className={twMerge(
        'whitespace-nowrap',
        baseClasses,
        variantClasses,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Tag;
