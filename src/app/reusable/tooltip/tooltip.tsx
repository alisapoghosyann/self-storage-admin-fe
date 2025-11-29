import { Text, TextStyle } from '@/app/elements/typography/text';
import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface TooltipProps {
  message: string;
  children: ReactNode;
  tooltipClassName?: string;
  tooltipArrowClassName?: string;
  textClassName?: string;
  isPositionRelative?: boolean;
}

const Tooltip: React.FC<TooltipProps> = ({
  message,
  children,
  tooltipClassName,
  tooltipArrowClassName,
  textClassName,
  isPositionRelative = true,
}) => {
  return (
    <div
      className={twMerge(
        'tooltip group break-all hover:z-[1]',
        isPositionRelative ? 'relative' : 'static',
      )}
    >
      {children}
      <div className="flex w-full justify-center">
        <div
          className={twMerge(
            'absolute z-[999] scale-0 rounded p-2 text-center group-hover:scale-100 group-hover:bg-primary-900',
            isPositionRelative ? 'top-full mt-2 w-[220px]' : 'mt-4',
            tooltipClassName,
          )}
        >
          <Text
            value={message}
            style={TextStyle.BodySmMedium}
            className={twMerge('whitespace-pre-wrap text-white', textClassName)}
          />
          <span
            className={twMerge(
              'absolute left-1/2 top-[-5px] h-0 w-0 -translate-x-1/2 transform border-b-[5px] border-l-[5px] border-r-[5px] border-transparent border-b-primary-900 hover:z-50',
              tooltipArrowClassName,
            )}
          ></span>
        </div>
      </div>
    </div>
  );
};

export default Tooltip;
