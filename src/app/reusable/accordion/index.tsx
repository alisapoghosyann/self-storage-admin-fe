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
import Checkbox from '@/assets/icons/checkbox.svg';
import ActiveCheckbox from '@/assets/icons/active-chekbox.svg';
import WarningCheckbox from '@/assets/icons/warning-checkbox.svg';
import DoneCheckbox from '@/assets/icons/done-checkbox.svg';
import { usePathname } from 'next/navigation';

interface AccordionProps {
  title: string | ReactNode;
  headerContent?: ReactNode;
  children:
    | ReactNode
    | ((params: {
        close: (
          focusableElement?:
            | HTMLElement
            | React.MutableRefObject<HTMLElement | null>,
        ) => void;
      }) => ReactNode);
  openToRight?: boolean;
  className?: string;
  classNameForButton?: string;
  classNameForDisclosure?: string;
  showWarning?: boolean;
  accordionIndex?: number;
  currentAccordionIndex?: number;
  setCurrentAccordionIndex?: (id: number) => void;
  isOpenAll?: boolean;
  disabled?: boolean;
  hoverArrowStyles?: string;
  isLargeTitle?: boolean;
}
const Accordion = ({
  title,
  children,
  className,
  headerContent,
  openToRight = false,
  classNameForButton,
  classNameForDisclosure,
  showWarning = false,
  accordionIndex,
  currentAccordionIndex,
  setCurrentAccordionIndex,
  disabled,
  isOpenAll,
  hoverArrowStyles,
  isLargeTitle = false,
}: AccordionProps) => {
  const currentPathname = usePathname();

  return (
    <Disclosure
      as="div"
      className={twMerge(
        'disclosure-headless rounded-xl bg-white',
        classNameForDisclosure,
      )}
    >
      {({ open, close }) => {
        const isDoneCheckboxVisible = !open && headerContent;

        return (
          <div
            className={twMerge(
              'rounded-xl border border-gray-100 bg-white',
              openToRight && open && !isOpenAll
                ? 'grid w-[970px] grid-cols-2 grid-rows-[auto,1fr] gap-x-4 border-0 border-inherit'
                : '',
              currentAccordionIndex == accordionIndex ||
                (currentAccordionIndex == 0 && accordionIndex == 1)
                ? 'opacity-100'
                : 'opacity-50',
              isDoneCheckboxVisible || isOpenAll ? 'opacity-100' : '',
              className,
            )}
          >
            <DisclosureButton
              disabled={disabled}
              onClick={() => {
                if (!open) {
                  if (accordionIndex && setCurrentAccordionIndex)
                    setCurrentAccordionIndex(accordionIndex);
                  const anotherAcccordion = document.querySelector(
                    '.disclosure-close-button',
                  );

                  if (
                    anotherAcccordion &&
                    !open &&
                    currentAccordionIndex !== accordionIndex
                  ) {
                    (anotherAcccordion as HTMLButtonElement).click();
                  }
                } else {
                  if (accordionIndex && setCurrentAccordionIndex)
                    setCurrentAccordionIndex(accordionIndex);
                }
              }}
              className={twMerge(
                'disclosure-button-headless flex h-16 w-full items-start justify-between rounded-xl bg-gray-50 px-6 text-left',
                !(openToRight && open) ? 'w-[477px] bg-white' : '',
                (!open && headerContent && !openToRight) || isOpenAll
                  ? 'bg-gray-50'
                  : '',
                !openToRight ? 'w-full' : '',
                classNameForButton,
              )}
            >
              <div className="flex w-full flex-col">
                <div className="flex items-center gap-x-2.5">
                  {currentPathname === '/dashboard/facilities' ? (
                    showWarning &&
                    (accordionIndex === 4 || accordionIndex === 1) ? (
                      <WarningCheckbox />
                    ) : currentAccordionIndex === accordionIndex ? (
                      <ActiveCheckbox />
                    ) : (!open && headerContent) || isOpenAll ? (
                      <DoneCheckbox />
                    ) : (
                      <Checkbox />
                    )
                  ) : openToRight ? (
                    open ? (
                      showWarning ? (
                        <WarningCheckbox />
                      ) : (
                        <ActiveCheckbox />
                      )
                    ) : !headerContent && !isOpenAll ? (
                      <Checkbox />
                    ) : null
                  ) : (!open && headerContent) || isOpenAll ? (
                    <DoneCheckbox />
                  ) : null}

                  {typeof title === 'string' ? (
                    <Text
                      style={
                        isLargeTitle
                          ? TextStyle.BodyBaseLargeMedium
                          : TextStyle.BodySmMedium
                      }
                      className="capitalize text-gray-600"
                      value={title}
                    />
                  ) : (
                    title
                  )}
                </div>
                {(open || isOpenAll) && headerContent && (
                  <div className="ml-[30px] mt-2 text-sm text-gray-500">
                    {headerContent}
                  </div>
                )}
              </div>
              {openToRight ? (
                open || isOpenAll ? (
                  <ChevronRight className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )
              ) : open ? (
                <div
                  className={twMerge(
                    'flex h-10 w-10 items-center justify-center rounded-xl',
                    hoverArrowStyles,
                  )}
                >
                  <ChevronUp className="text-gray-500" />
                </div>
              ) : (
                <div
                  className={twMerge(
                    'flex h-10 w-10 items-center justify-center rounded-xl',
                    hoverArrowStyles,
                  )}
                >
                  <ChevronDown className="text-gray-500" />
                </div>
              )}
            </DisclosureButton>
            {!isOpenAll && currentAccordionIndex === accordionIndex && (
              <DisclosurePanel className="panell origin-top transition duration-200 ease-in-out data-[closed]:-translate-y-6 data-[closed]:opacity-0">
                {typeof children === 'function'
                  ? children({ close })
                  : children}
              </DisclosurePanel>
            )}
          </div>
        );
      }}
    </Disclosure>
  );
};

Accordion.displayName = 'Accordion';

export default Accordion;
