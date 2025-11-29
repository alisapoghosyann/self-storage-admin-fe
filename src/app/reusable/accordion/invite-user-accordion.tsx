'use client';
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react';
import ChevronDown from '@/assets/icons/chevron-bottom.svg';
import ChevronUp from '@/assets/icons/chevron-top.svg';
import ChevronRight from '@/assets/icons/chevron-right.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import { ReactNode } from 'react';
import Check from '@/app/elements/check/check';
type DisclosurePanel = {
  open: boolean;
  close: () => void;
  key?: number;
  index?: number;
};
type CheckVariant = 'checked' | 'error' | 'active' | 'secondary';
interface InviteUserAccordionProps {
  title: string | ReactNode;
  children: ReactNode;
  classNameForButton?: string;
  classNameForDisclosure?: string;
  classNameForTitle?: string;
  openToRight?: boolean;
  onToggle?: (panel: DisclosurePanel) => void;
  variantOfCheck?: CheckVariant;
  showCheck: boolean;
  disabled?: boolean;
  defaultOpen?: boolean;
  index?: number;
  disclosureType?: 'li' | 'div' | 'button';
}
const InviteUserAccordion = ({
  title,
  children,
  classNameForButton,
  classNameForDisclosure,
  classNameForTitle,
  openToRight,
  onToggle,
  variantOfCheck,
  showCheck,
  disabled,
  index,
  disclosureType = 'div',
}: InviteUserAccordionProps) => {
  return (
    <Disclosure
      as={disclosureType}
      className={twMerge(
        'rounded-2xl border border-gray-100 bg-white',
        classNameForDisclosure,
        disabled ? 'opacity-50' : '',
      )}
    >
      {(panel) => {
        const { open, close } = panel;
        return (
          <>
            <DisclosureButton
              type="button"
              onClick={() => {
                if (!open) {
                  close();
                }

                if (onToggle) {
                  onToggle({ ...panel, key: index, index });
                }
              }}
              disabled={disabled}
              className={twMerge(
                'flex w-full items-center justify-between rounded-xl bg-gray-50 px-[14px] py-5 text-left',
                classNameForButton,
              )}
            >
              <div className="flex items-center gap-[10px]">
                {showCheck && <Check variant={variantOfCheck}></Check>}
                {typeof title === 'string' ? (
                  <Text
                    style={TextStyle.BodySmMedium}
                    className={twMerge(
                      'capitalize text-gray-600',
                      classNameForTitle,
                    )}
                    value={title}
                  />
                ) : (
                  title
                )}
              </div>
              {open ? (
                openToRight ? (
                  <ChevronRight className="size-6 text-gray-500" />
                ) : (
                  <ChevronUp className="size-6 text-gray-500" />
                )
              ) : (
                <ChevronDown className="size-6 text-gray-500" />
              )}
            </DisclosureButton>
            <DisclosurePanel
              transition
              className="origin-top transition duration-200 ease-in-out data-[closed]:-translate-y-6 data-[closed]:opacity-0"
            >
              {children}
            </DisclosurePanel>
          </>
        );
      }}
    </Disclosure>
  );
};
export default InviteUserAccordion;
