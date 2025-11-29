import { Text, TextStyle } from '@/app/elements/typography/text';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild,
} from '@headlessui/react';
import CloseIcon from '@/assets/icons/close.svg';

const SignatureModal = ({
  url,
  isOpen,
  close,
}: {
  url: string;
  isOpen: boolean;
  close: () => void;
}) => {
  return (
    <Dialog open={isOpen} onClose={() => {}} className="relative z-[101]">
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
          <DialogPanel className="flex h-[731px] w-[670px] flex-col gap-2 rounded-lg bg-white p-5 shadow-lg">
            <>
              <div className="flex justify-between">
                <Text
                  style={TextStyle.BodyBaseLargeSemibold}
                  value="Draw Your Signature"
                />
                <CloseIcon className="cursor-pointer" onClick={close} />
              </div>
              <iframe
                src={url}
                width={630}
                height={670}
                style={{
                  borderRadius: '12px',
                  padding: '10px',
                  border: '1px solid #E2E8F0',
                }}
              />
            </>
          </DialogPanel>
        </TransitionChild>
      </div>
    </Dialog>
  );
};

export default SignatureModal;
