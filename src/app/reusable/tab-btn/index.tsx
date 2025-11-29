import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import React from 'react';
import { twMerge } from 'tailwind-merge';

type TabButtonProps = {
  value: string;
  onClick: (period: string) => void;
  isActive: boolean;
};

const TabButton: React.FC<TabButtonProps> = ({ value, onClick, isActive }) => {
  return (
    <Button
      type="button"
      variant="ghost"
      className={twMerge(
        'h-full w-full rounded-xl py-1',
        isActive ? 'bg-white shadow-sm' : 'hover:text-gray-900',
      )}
      onClick={() => onClick(value)}
    >
      <Text
        style={TextStyle.BodySmRegular}
        value={value}
        className={twMerge(
          !isActive ? 'text-gray-400' : 'text-primary-600',
          'whitespace-nowrap',
        )}
      />
    </Button>
  );
};

export default TabButton;
