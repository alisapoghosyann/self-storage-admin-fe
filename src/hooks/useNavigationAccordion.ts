import { Dispatch, SetStateAction } from 'react';
import { AccordionTitleEnum } from '@/types/enums/enums';

type DisclosurePanel = {
  open: boolean;
  close: () => void;
  key?: number;
  index?: number;
};

interface IuseAccordionNavigation {
  activeDisclosurePanel: DisclosurePanel | null;
  setActiveDisclosurePanel: Dispatch<SetStateAction<DisclosurePanel | null>>;
  handleCloseRightSide?: () => void;
  isClosedRightSide: boolean;
  setIsClosedRightSide?: Dispatch<SetStateAction<boolean>>;
}

const useAccordionNavigation = ({
  activeDisclosurePanel,
  setActiveDisclosurePanel,
  handleCloseRightSide,
  isClosedRightSide,
  setIsClosedRightSide,
}: IuseAccordionNavigation) => {
  const data = Object.values(AccordionTitleEnum);

  function togglePanels(newPanel: DisclosurePanel) {
    if (activeDisclosurePanel) {
      if (
        activeDisclosurePanel.key !== newPanel.key &&
        activeDisclosurePanel.open
      ) {
        activeDisclosurePanel.close();
      }
    }
    setActiveDisclosurePanel({
      ...newPanel,
      open: !newPanel.open || isClosedRightSide,
      index: newPanel.index,
    });
  }

  const navigateAccordion = (direction: string) => {
    let newIndex = 0;
    if (activeDisclosurePanel) {
      const currentIndex = activeDisclosurePanel.index || 0;
      if (direction === 'next') {
        if (currentIndex === 2) {
          const allDisclosureButtons =
            document.querySelectorAll('ul > li button');
          allDisclosureButtons.forEach((button) => {
            const htmlButton = button as HTMLButtonElement;
            if (htmlButton) {
              htmlButton.click();
            }
          });
          if (handleCloseRightSide) handleCloseRightSide();
          return;
        } else {
          newIndex = currentIndex + 1;
        }
      } else if (direction === 'prev') {
        newIndex = currentIndex > 0 ? currentIndex - 1 : 0;
      }
      activeDisclosurePanel.close();
    } else if (data.length > 0) {
      if (direction === 'next') {
        newIndex = 0;
      } else {
        if (isClosedRightSide) {
          const allDisclosureButtons =
            document.querySelectorAll('ul > li button');
          allDisclosureButtons.forEach((button) => {
            const htmlButton = button as HTMLButtonElement;
            if (htmlButton) {
              htmlButton.click();
            }
          });
          if (setIsClosedRightSide) setIsClosedRightSide(false);
          return;
        }
        newIndex = data.length - 1;
      }
    }

    const targetDisclosure = document.querySelectorAll('ul > li')[newIndex];
    if (targetDisclosure) {
      const button = targetDisclosure.querySelector('button');
      if (button) {
        button.click();
      }
    }
  };

  return { togglePanels, navigateAccordion };
};

export default useAccordionNavigation;
