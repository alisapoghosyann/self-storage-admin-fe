import { forwardRef, ReactNode } from 'react';

export enum TextStyle {
  Header1,
  Header2,
  Header3,
  Header4,
  Header5,
  SubHeader,
  BodyXLarge,
  BodyBaseLargeBold,
  BodyBaseLargeMedium,
  BodyBaseLargeSemibold,
  BodyBaseLarge,
  BodySmBold,
  BodySmSemiBold,
  BodySmMedium,
  BodySmRegular,
  BodySmallBold,
  BodySmallSemiBold,
  BodySmallMedium,
  BodySmallRegular,
  BodyBaseBold,
}

type TextProps = {
  style: TextStyle;
  value: string | number | ReactNode;
  className?: string;
};

export const Text = forwardRef<HTMLDivElement, TextProps>(
  ({ style, value, className }, ref) => {
    let styleClass = className ? `${className} ` : '';
    switch (style) {
      case TextStyle.Header1:
        styleClass += 'text-sm md:text-[40px]/[50px] font-bold';
        break;
      case TextStyle.Header2:
        styleClass += 'text-sm md:text-[32px]/[40px] font-bold';
        break;
      case TextStyle.Header3:
        styleClass += 'text-sm md:text-[24px]/[30px] font-bold';
        break;
      case TextStyle.Header4:
        styleClass += 'text-sm md:text-[22px]/[27.5px] font-bold';
        break;
      case TextStyle.Header5:
        styleClass += 'text-sm md:text-[18px]/[25.2px] font-bold';
        break;
      case TextStyle.SubHeader:
        styleClass += 'text-sm md:text-base/[22.4px] font-bold';
        break;
      case TextStyle.BodyXLarge:
        styleClass += 'text-xl/[30px]';
        break;
      case TextStyle.BodyBaseLargeSemibold:
        styleClass += 'text-base/[24px] font-semibold';
        break;
      case TextStyle.BodyBaseBold:
        styleClass += 'text-base/[24px] font-bold';
        break;
      case TextStyle.BodyBaseLargeMedium:
        styleClass += 'text-base/[24px] font-medium';
        break;
      case TextStyle.BodyBaseLarge:
        styleClass += 'text-base/[24px]';
        break;
      case TextStyle.BodySmBold:
        styleClass += 'text-sm/[22.4px] font-bold';
        break;
      case TextStyle.BodySmSemiBold:
        styleClass += 'text-sm/[22.4px] font-semibold';
        break;
      case TextStyle.BodySmMedium:
        styleClass += 'text-sm/[22.4px] font-medium';
        break;
      case TextStyle.BodySmRegular:
        styleClass += 'text-sm/[22.4px]';
        break;
      case TextStyle.BodySmallBold:
        styleClass += 'text-xs/[20px] font-bold';
        break;
      case TextStyle.BodySmallSemiBold:
        styleClass += 'text-xs/[20px] font-semibold';
        break;
      case TextStyle.BodySmallMedium:
        styleClass += 'text-xs/[20px] font-medium';
        break;
      case TextStyle.BodySmallRegular:
        styleClass += 'text-xs/[20px]';
        break;
    }

    return (
      <div ref={ref} className={styleClass}>
        {value}
      </div>
    );
  },
);

Text.displayName = 'Text';
