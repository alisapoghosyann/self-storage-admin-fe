import { ReactNode } from 'react';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild,
} from '@headlessui/react';
import XMarkIcon from '@/assets/icons/close.svg';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';

interface IDrawner {
  value: string;
  className?: string;
  headerClassName?: string;
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
  type?: 'drawer' | 'modal';
  classNameForTitle?: string;
  classNameForTransitionChild?: string;
  classNameForChildren?: string;
  position?: string;
  bgclassName?: string;
}

const Drawner = ({
  value,
  className,
  headerClassName,
  children,
  isOpen,
  onClose,
  type = 'drawer',
  classNameForTitle,
  classNameForTransitionChild,
  classNameForChildren,
  bgclassName,
  position,
}: IDrawner) => (
  <Dialog open={isOpen} onClose={onClose} className="relative z-[100]">
    <DialogBackdrop
      transition
      className={twMerge(
        'fixed inset-0 bg-gray-900/50 transition-opacity',
        bgclassName,
      )}
    />
    {type === 'drawer' ? (
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className={twMerge(
              'pointer-events-none fixed inset-y-0 flex max-w-full pl-6',
              position ?? 'right-0',
            )}
          >
            <DialogPanel
              transition
              className={twMerge(
                'pointer-events-auto relative transform transition duration-500 ease-in-out sm:duration-700',
                position
                  ? 'data-[closed]:translate-x-0'
                  : 'data-[closed]:translate-x-full',
              )}
            >
              <TransitionChild>
                <div
                  className={twMerge(
                    'drawner-container my-6 mr-6 flex h-[calc(100vh-48px)] w-max flex-col rounded-[16px] bg-white p-6 shadow-lg duration-500 ease-in-out data-[closed]:opacity-0',
                    classNameForTransitionChild,
                  )}
                >
                  <div
                    className={twMerge(
                      'border-b-200 mb-4 flex items-center justify-between border-b pb-3',
                      classNameForTitle,
                      headerClassName,
                    )}
                  >
                    <Text
                      style={TextStyle.BodySmSemiBold}
                      value={value}
                      className="text-gray-900"
                    />
                    <Button
                      variant="ghost"
                      className="p-0"
                      onClick={onClose}
                      type="button"
                    >
                      <XMarkIcon
                        aria-hidden="true"
                        className="size-6 text-gray-900"
                      />
                    </Button>
                  </div>
                  <div
                    className={twMerge(
                      'relative flex-1',
                      className,
                      classNameForChildren,
                    )}
                  >
                    {children}
                  </div>
                </div>
              </TransitionChild>
            </DialogPanel>
          </div>
        </div>
      </div>
    ) : (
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
              'w-max rounded-lg bg-white p-6 shadow-lg',
              className,
            )}
          >
            <div className="flex items-center justify-between border-b pb-3">
              <Text
                style={TextStyle.BodySmSemiBold}
                value={value}
                className="text-gray-900"
              />
              <Button variant="ghost" className="p-0" onClick={onClose}>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </Button>
            </div>
            <div className={twMerge('relative flex-1', classNameForChildren)}>
              {children}
            </div>
          </DialogPanel>
        </TransitionChild>
      </div>
    )}
  </Dialog>
);

export default Drawner;
