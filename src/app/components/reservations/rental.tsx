import Loading from '@/app/elements/loading';
import { Text, TextStyle } from '@/app/elements/typography/text';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild,
} from '@headlessui/react';
import { useFormContext } from 'react-hook-form';
import XMarkIcon from '@/assets/icons/close.svg';
import Button from '@/app/elements/button/button';

type IStatus = 'none' | 'loading' | 'success';

interface IStepInfo {
  name: string;
  status: string[];
}
interface ISteps {
  1: IStepInfo;
  2: IStepInfo;
  3: IStepInfo;
}

const steps: ISteps = {
  1: {
    name: 'Checking data',
    status: ['loading', 'success', 'success'],
  },
  2: {
    name: 'Payment Creation',
    status: ['none', 'loading', 'success'],
  },
  3: {
    name: 'Reservation Creation',
    status: ['none', 'none', 'loading'],
  },
};

const RenatlFinish = ({
  step,
  error,
  onClose,
}: {
  step: number;
  error: string | null;
  onClose: () => void;
}) => {
  const { resetField, setValue, reset } = useFormContext();

  return (
    <Dialog open={true} onClose={() => {}} className="relative z-[100]">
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
          <DialogPanel className="flex h-[258px] w-[468px] flex-col justify-between rounded-lg bg-white p-5 shadow-lg">
            <div className="flex flex-col gap-2">
              <div className="flex w-full items-center justify-between">
                <Text
                  style={TextStyle.Header5}
                  value="Reservation Creation"
                  className="text-gray-900"
                />
                {error ? (
                  <Button
                    variant="ghost"
                    className="p-0"
                    onClick={() => {
                      if (step !== 3) {
                        setValue('currentStep', step == 2 ? 5 : 1);
                      } else {
                        reset({});
                      }
                      resetField('step', { keepError: false });
                      onClose();
                    }}
                    type="button"
                  >
                    <XMarkIcon
                      aria-hidden="true"
                      className="size-6 text-gray-900"
                    />
                  </Button>
                ) : null}
              </div>
              <Text
                style={TextStyle.BodyBaseLarge}
                value="Your reservation is currently in process. Please wait until the loading is completed."
                className="text-gray-500"
              />
            </div>
            {error ? (
              <Text
                style={TextStyle.BodySmMedium}
                value={error}
                className="text-red-500"
              />
            ) : null}
            <div className="flex flex-col gap-4 px-4">
              <div className="flex gap-1">
                <Text
                  style={TextStyle.BodySmSemiBold}
                  value={`${step}/3:`}
                  className="text-gray-900"
                />
                <Text
                  style={TextStyle.BodySmMedium}
                  value={steps[step as keyof ISteps].name}
                  className="text-gray-900"
                />
              </div>
              <div className="flex justify-between pb-4">
                {Object.values(steps).map((_, idx) => (
                  <Loading
                    key={idx}
                    status={
                      step - 1 == idx && error
                        ? 'error'
                        : (steps[(idx + 1) as keyof ISteps].status[
                            step - 1
                          ] as IStatus)
                    }
                  />
                ))}
              </div>
            </div>
          </DialogPanel>
        </TransitionChild>
      </div>
    </Dialog>
  );
};

export default RenatlFinish;
