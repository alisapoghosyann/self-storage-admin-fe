import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import Spinner from '../spinner';
import CheckIcon from '@/assets/icons/check-green.svg';
import Dropdown from '@/app/reusable/popover/dropdown';
import ChevronUp from '@/assets/icons/chevron-up-white.svg';
import { useReservationStore } from '@/store/zustand/reservations';

type FormNavigationProps = {
  isPending: boolean;
  isFormValid: boolean;
  onNext: () => void;
  onSaveDraft?: () => Promise<void>;
  onPrev: () => void;
  step: number | null;
  isTheWholeFormValid?: boolean;
  isLastStep?: boolean;
  isEdit: boolean;
  isShowAll: boolean;
  onClose: () => void;
};

const FormNavigation: React.FC<FormNavigationProps> = ({
  isPending,
  isFormValid,
  onNext,
  onPrev,
  step,
  isTheWholeFormValid,
  isLastStep,
  isEdit,
  isShowAll,
  onSaveDraft,
  onClose,
}) => {
  const { isDisabled, isPendingShown } = useReservationStore();

  const isCurrentStepValid = step !== null ? isFormValid : true;
  const dropdownOptions = [
    {
      title: 'Next',
      onClick: isCurrentStepValid || !isDisabled ? onNext : () => {},
    },
    ...(onSaveDraft
      ? [
          {
            title: 'Save Draft',
            onClick: async () => {
              await onSaveDraft();
              onClose();
            },
          },
        ]
      : []),
  ];

  return (
    <div className="flex items-center justify-between">
      {isPendingShown && onSaveDraft ? (
        <div className="mt-4 flex w-full items-center gap-2">
          {isPending ? <Spinner /> : <CheckIcon />}
          <Text
            value={isPending ? 'Saving changes' : 'Saved just now'}
            style={TextStyle.BodySmRegular}
            className="text-gray-900"
          />
        </div>
      ) : null}
      <div className="mt-4 flex w-full justify-end gap-4">
        {step !== null && step > 0 && (
          <Button
            type="button"
            variant="secondary"
            onClick={onPrev}
            className="flex h-[48px] items-center justify-center border-primary-600 bg-white px-7 py-2 font-normal text-primary-600"
          >
            Previous
          </Button>
        )}
        <div
          className={twMerge(
            'relative flex rounded-xl bg-white',
            !isShowAll ? 'flex' : 'hidden',
          )}
        >
          <Button
            type="button"
            variant={
              step !== null && isDisabled
                ? 'disabled'
                : isPending
                  ? 'loading'
                  : isEdit
                    ? isLastStep
                      ? isTheWholeFormValid
                        ? 'primary'
                        : 'disabled'
                      : 'primary'
                    : isCurrentStepValid
                      ? 'primary'
                      : 'disabled'
            }
            disabled={
              isEdit
                ? isLastStep
                  ? !isTheWholeFormValid
                  : false
                : !isCurrentStepValid || (step !== null && isDisabled)
            }
            className={twMerge(
              'flex h-[48px] w-[104px] items-center justify-center px-7 py-2',
              !isShowAll ? 'flex' : 'hidden',
              onSaveDraft ? 'rounded-r-none' : '',
            )}
            onClick={onNext}
          >
            Next
          </Button>
          {onSaveDraft && !isShowAll && (
            <Dropdown
              position="top"
              items={dropdownOptions}
              onClick={(title) => {
                const selectedOption = dropdownOptions.find(
                  (opt) => opt.title === title,
                );
                selectedOption?.onClick();
              }}
              itemClassName={twMerge(
                'w-[154px] -mt-3 -translate-x-6',
                step !== null ? '-ml-7' : '-ml-4',
              )}
              poper={
                <Button
                  type="button"
                  className="ml-[1px] flex h-[48px] items-center justify-center rounded-l-none px-3 py-3 active:border-none"
                >
                  <ChevronUp />
                </Button>
              }
            />
          )}
        </div>

        <Button
          variant={isPending ? 'loading' : 'primary'}
          disabled={!isCurrentStepValid || isPending}
          className={twMerge(
            'h-[48px] items-center justify-center px-7 py-2',
            !isShowAll ? 'hidden' : 'flex',
          )}
        >
          {isEdit ? 'Update' : 'Create'}
        </Button>
      </div>
    </div>
  );
};

export default FormNavigation;
