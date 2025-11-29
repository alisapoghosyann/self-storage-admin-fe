import { twMerge } from 'tailwind-merge';
import React from 'react';
import Link from 'next/link';
import ArrowLeft from '@/assets/icons/chevron-left-light.svg';
import { Text, TextStyle } from '../typography/text';

interface ICustomLink {
  href: string;
  className?: string;
  label: string;
  textClassname?: string;
  isArrow?: boolean;
}
const CustomLink: React.FC<ICustomLink> = ({
  href,
  className,
  textClassname,
  label,
  isArrow,
}) => {
  return (
    <Link href={href} className={className}>
      {isArrow ? <ArrowLeft /> : null}
      <Text
        value={label}
        style={TextStyle.BodySmBold}
        className={twMerge('text-primary-600', textClassname)}
      />
    </Link>
  );
};

export default CustomLink;
