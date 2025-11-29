import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild,
} from '@headlessui/react';
import { ReactNode, useState } from 'react';
import Spinner from '../spinner';
import CloseIcon from '@/assets/icons/close.svg';
import { twMerge } from 'tailwind-merge';

interface IModal {
  children: ReactNode;
  isOpen: boolean;
  submit?: () => void;
  close: () => void;
  title: string;
  subTitle?: string;
  submitButtonText?: string;
  boxClassName?: string;
  hasCloseButton?: boolean;
}

const Modal = ({
  children,
  isOpen,
  submit,
  close,
  title,
  subTitle,
  submitButtonText = 'Send',
  boxClassName = '',
  hasCloseButton,
}: IModal) => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Dialog open={isOpen} onClose={close} className={'relative z-[1000]'}>
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-900/50 transition-opacity"
      />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <TransitionChild
          enter="transition-opacity duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <DialogPanel
            className={twMerge(
              'w-[468px] rounded-lg bg-white p-5 shadow-lg',
              boxClassName,
            )}
          >
            <div className="flex flex-col gap-2 border-b pb-2">
              <div className="flex items-center justify-between">
                <Text
                  style={TextStyle.BodyBaseLargeSemibold}
                  value={title}
                  className="text-gray-900"
                />
                {hasCloseButton ? (
                  <CloseIcon className="cursor-pointer" onClick={close} />
                ) : null}
              </div>
              {subTitle && (
                <Text
                  style={TextStyle.BodySmRegular}
                  value={subTitle}
                  className="text-gray-600"
                />
              )}
            </div>
            {children}
            <div className="mt-5 flex justify-end gap-3">
              <Button
                type="button"
                onClick={close}
                className="h-12 w-[108px]"
                variant="secondary"
              >
                Cancel
              </Button>
              {submit ? (
                <Button
                  type="button"
                  onClick={() => {
                    setIsLoading(true);
                    submit();
                  }}
                  className="flex h-12 w-[108px] items-center justify-center"
                  variant="primary"
                  disabled={isLoading}
                >
                  {isLoading ? <Spinner /> : submitButtonText}
                </Button>
              ) : null}
            </div>
          </DialogPanel>
        </TransitionChild>
      </div>
    </Dialog>
  );
};

export default Modal;
