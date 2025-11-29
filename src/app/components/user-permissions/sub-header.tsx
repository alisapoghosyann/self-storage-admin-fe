'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import BackIcon from '@/assets/icons/arrow_back.svg';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { User } from '@/types/data-types/permissions';

interface SubHeaderProps {
  user?: User;
}

const SubHeader = ({ user }: SubHeaderProps) => {
  const [targetElement, setTargetElement] = useState<Element | null>(null);

  useEffect(() => {
    setTargetElement(document.querySelector('#sub-header'));
  }, []);

  if (!targetElement) return null;

  const fullName = user ? `${user.firstName} ${user.lastName}` : '';
  const email = user?.email ? `(${user.email})` : '';

  return createPortal(
    <div className="mb-6 flex gap-3">
      <Link href="/dashboard/users">
        <BackIcon />
      </Link>
      <div className="flex gap-1">
        <Text
          value="Permissions - "
          style={TextStyle.Header5}
          className="text-gray-900"
        />
        <Text
          value={fullName}
          style={TextStyle.Header5}
          className="text-gray-900"
        />
        <Text
          value={email}
          style={TextStyle.BodyBaseLarge}
          className="text-gray-400"
        />
      </div>
    </div>,
    targetElement,
  );
};

export default SubHeader;
