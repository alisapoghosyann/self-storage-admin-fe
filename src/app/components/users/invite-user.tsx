import InviteUserAccordion from '@/app/reusable/accordion/invite-user-accordion';
import { AccordionTitleEnum } from '@/types/enums/enums';
import Button from '@/app/elements/button/button';
import CloseIcon from '@/assets/icons/close.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import UserFacilitiesContent from './facilities-user-invite';
import LeftSideContentOfFacilitiesForInviteUser from './leftside-facilities-user-invite';
import { twMerge } from 'tailwind-merge';
import LeftSideGeneralInformationContent from './leftside-generalinfo-user-invite';
import CrudUser from './crud-users';
import UserPermissionsContent from './permissions-user-invite';
import LeftSideContentPermissionsForInviteUser from './leftside-permissions-user-invite';
import { useInviteUserForm } from '@/hooks/useInviteUserForm';
import { FormProvider } from 'react-hook-form';
import useAccordionNavigation from '@/hooks/useNavigationAccordion';
import { User } from '@/types/data-types/users';
import Spinner from '@/app/reusable/spinner';
import { toast } from 'react-toastify';
import FormPersist from '@/app/reusable/form-persist';
import XMarkIcon from '@/assets/icons/close.svg';
import { useRef } from 'react';

const InviteUser = ({
  onCloseModal,
  isEdit,
  popupTitle,
}: {
  onCloseModal: () => void;
  isEdit?: boolean;
  popupTitle?: string;
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const {
    methods,
    activeDisclosurePanel,
    setActiveDisclosurePanel,
    isClosedRightSide,
    setIsClosedRightSide,
    handleSubmit,
    onSubmit,
    isFormValid,
    variantOfCheck,
    defineDisabled,
    handleCloseRightSide,
    isPending,
    isFetchingExistingUser,
    data,
    userId,
    defineDisableForNextButton,
  } = useInviteUserForm({ onCloseModal });

  const { togglePanels, navigateAccordion } = useAccordionNavigation({
    activeDisclosurePanel,
    setActiveDisclosurePanel,
    handleCloseRightSide,
    isClosedRightSide,
    setIsClosedRightSide,
  });

  const activeIndex = activeDisclosurePanel?.index;
  const onClose = () => {
    setActiveDisclosurePanel(null);
    activeDisclosurePanel?.close();
  };

  const contentOfAccordions = [
    {
      title: AccordionTitleEnum.GeneralInformation,
      content: <CrudUser isEdit={isEdit} />,
      leftSideContent: <LeftSideGeneralInformationContent />,
    },
    {
      title: AccordionTitleEnum.Facility,
      content: <UserFacilitiesContent />,
      leftSideContent: <LeftSideContentOfFacilitiesForInviteUser />,
    },
    {
      title: AccordionTitleEnum.Permission,
      content: <UserPermissionsContent />,
      leftSideContent: <LeftSideContentPermissionsForInviteUser />,
    },
  ];

  const accordions = Object.values(AccordionTitleEnum);
  const showPreviousButton = () => {
    if (activeDisclosurePanel) {
      return activeDisclosurePanel.key !== 0;
    }
    if (isClosedRightSide) {
      return true;
    }
    return false;
  };

  const handleNext = async () => {
    if (isClosedRightSide && isFormValid) {
      try {
        handleSubmit(onSubmit)();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'action failed';
        toast.error(errorMessage);
      }
    } else {
      navigateAccordion('next');
    }
  };

  if (isFetchingExistingUser && userId)
    return (
      <div className="flex h-full min-w-[525px] items-center justify-center">
        <Spinner />
      </div>
    );

  const handleMouseDown = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    if (containerRef.current) {
      const container = containerRef.current;
      const { right } = container.getBoundingClientRect();
      const isScrollbarClick =
        event.clientX >= right - 20 && event.clientX <= right;

      if (isScrollbarClick) {
        event.stopPropagation();
        event.preventDefault();
      }
    }
  };

  return (
    <FormProvider {...methods}>
      {!isEdit && <FormPersist formKey="createUserForm" />}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex gap-4">
          <div className="overflow-position flex min-h-[calc(100vh-100px)] min-w-[477px] grow flex-col justify-between overflow-y-auto">
            <ul
              className={twMerge(
                'flex flex-col gap-2 border-gray-200',
                isClosedRightSide &&
                  'max-h-[calc(100vh-180px)] overflow-y-auto',
              )}
            >
              <div className="flex items-center justify-between border-b pb-3">
                <Text
                  style={TextStyle.BodySmSemiBold}
                  value={popupTitle}
                  className="text-gray-900"
                />
                <Button
                  variant="ghost"
                  type="button"
                  className="p-0"
                  onClick={onCloseModal}
                >
                  <XMarkIcon aria-hidden="true" className="size-6" />
                </Button>
              </div>
              {accordions.map((title, index) => {
                const showLeftContent =
                  activeDisclosurePanel?.index === index || isClosedRightSide;
                return (
                  <InviteUserAccordion
                    showCheck={true}
                    disclosureType="li"
                    key={index}
                    title={title as string}
                    classNameForButton={twMerge(
                      'border-[0px] bg-white py-[17px] rounded-xl',
                      activeDisclosurePanel?.index === index && 'bg-gray-50',
                      isClosedRightSide && 'bg-gray-50',
                    )}
                    classNameForDisclosure="border-none bg-gray-50"
                    classNameForTitle="normal-case"
                    openToRight={true}
                    disabled={
                      (data as User)?.id ? false : defineDisabled(index)
                    }
                    onToggle={(panel) => {
                      togglePanels(panel);
                    }}
                    variantOfCheck={variantOfCheck(index)}
                    index={index}
                  >
                    <div className="max-h-[500px] overflow-y-auto">
                      {showLeftContent &&
                        contentOfAccordions[index].leftSideContent}
                    </div>
                  </InviteUserAccordion>
                );
              })}
            </ul>
            <div className="flex w-full justify-end gap-4 pt-4">
              {showPreviousButton() && (
                <Button
                  type="button"
                  variant="upload"
                  onClick={() => navigateAccordion('prev')}
                  className="flex h-[48px] items-center justify-center border-[1px] border-primary-600 bg-white px-7 py-2"
                >
                  Previous
                </Button>
              )}

              <Button
                type="button"
                variant={
                  !isEdit
                    ? isPending
                      ? 'loading'
                      : !isFormValid ||
                          defineDisableForNextButton(activeIndex as number)
                        ? 'disabled'
                        : 'primary'
                    : activeIndex === 2 && !isFormValid
                      ? 'disabled'
                      : 'primary'
                }
                disabled={
                  (isEdit && activeIndex === 2 && !isFormValid) ||
                  (!isEdit && !isFormValid) ||
                  defineDisableForNextButton(activeIndex as number)
                }
                className="flex h-[48px] items-center justify-center px-7 py-2"
                onClick={handleNext}
              >
                {isClosedRightSide ? (isEdit ? 'Update' : 'Invite') : 'Next'}
              </Button>
            </div>
          </div>
          {activeIndex != null && (
            <div className="h-[calc(100vh-100px)] w-[477px] rounded-2xl border-[0px] bg-gray-50 shadow-medium">
              <div className="mx-5 flex items-center justify-between border-b border-gray-200 pb-4 pt-5">
                <Text
                  style={TextStyle.BodySmSemiBold}
                  value={contentOfAccordions[activeIndex]?.title}
                  className="gray-900"
                />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={onClose}
                  className="py-0 pr-0"
                >
                  <CloseIcon className="text-gray-900" />
                </Button>
              </div>
              <div
                ref={containerRef}
                onMouseDown={handleMouseDown}
                className={twMerge(
                  'h-full max-h-[calc(100vh-180px)] px-5 pt-4',
                  activeIndex !== 0 && 'overflow-y-auto',
                )}
              >
                {contentOfAccordions[activeIndex]?.content}
              </div>
            </div>
          )}
        </div>
      </form>
    </FormProvider>
  );
};
export default InviteUser;
