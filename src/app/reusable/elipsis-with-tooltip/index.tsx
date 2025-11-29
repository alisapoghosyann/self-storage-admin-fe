import React, { ReactNode, useEffect, useId, useRef, useState } from 'react';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import dynamic from 'next/dynamic';

const Tooltip = dynamic(() => {
  return import('react-tooltip').then((module) => module.Tooltip);
});

interface EllipsisTooltipProps {
  text: ReactNode;
  className: string;
}

const EllipsisWithTooltip: React.FC<EllipsisTooltipProps> = ({
  text,
  className,
}) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);
  const id = useId();

  useEffect(() => {
    const checkOverflow = () => {
      if (textRef.current) {
        const isOverflowing =
          textRef.current.scrollWidth > textRef.current.clientWidth;
        setIsTruncated(isOverflowing);
      }
    };
    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [text]);

  return (
    <>
      <div
        ref={textRef}
        data-tooltip-id={id}
        data-tooltip-place="bottom"
        data-tooltip-offset={7}
        className={twMerge(
          'cursor-default truncate font-medium text-gray-500',
          className,
        )}
      >
        {text}
      </div>
      {isTruncated && (
        <Tooltip
          id={id}
          clickable
          style={{
            backgroundColor: '#032940',
            borderRadius: '4px',
            textAlign: 'center',
            width: 'fit-content',
            maxWidth: '300px',
            zIndex: 1000000000,
          }}
          opacity={1}
        >
          <Text
            value={text}
            style={TextStyle.BodySmMedium}
            className="break-words text-white"
          />
        </Tooltip>
      )}
    </>
  );
};

export default EllipsisWithTooltip;
