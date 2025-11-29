import { useState } from 'react';
import Button from '@/app/elements/button/button';
import XMarkIcon from '@/assets/icons/close.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { FormStep } from '@/types/data-types/data';
import FormStepHeader from './form-step-header';
import FormNavigation from './navigation';
import { toast } from 'react-toastify';
import { useFormContext } from 'react-hook-form';

type MultiStepFormProps = {
  data: FormStep[];
  page: string;
  onClose: () => void;
  handleAdd?: () => void;
  isPending: boolean;
  isEdit: boolean | undefined;
  hasDraft?: boolean;
};

const MultiStepForm: React.FC<MultiStepFormProps> = ({
  data,
  page,
  onClose,
  handleAdd,
  isPending,
  isEdit,
  hasDraft,
}) => {
  const { setValue, watch } = useFormContext();
  const currentStep = watch('currentStep') ?? null;

  const [nestedStep, setNestedStep] = useState<number | null>(0);
  const [showInfo, setShowInfo] = useState<number[] | null>(null);

  const handleNestedStepChange = (nestedIdx: number) => {
    setNestedStep(nestedIdx);
  };

  const handleNext = async () => {
    if (currentStep !== null && data[currentStep].onNext) {
      try {
        await data[currentStep].onNext();
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : error;
        toast.error(errorMessage as string);
        return;
      }
    }
    if (currentStep === null) {
      setValue('currentStep', 0);
      setShowInfo([0]);
    } else if (
      currentStep < data.length - 1 &&
      (isEdit || data[currentStep].isFormValid)
    ) {
      setValue('currentStep', currentStep + 1);
      setShowInfo([currentStep + 1]);
      setNestedStep(0);
    } else if (currentStep === data.length - 1) {
      setValue('currentStep', null);
      setNestedStep(null);
      setShowInfo(data.map((_, idx) => idx));
    }
  };

  const handlePrev = () => {
    if (currentStep !== null && currentStep > 0) {
      setValue('currentStep', currentStep - 1);
      setShowInfo([currentStep - 1]);
      setNestedStep(0);
    }
  };

  const isCurrentStepValid =
    currentStep !== null ? data[currentStep]?.isFormValid : true;

  const isTheWholeFormValid = data.every((el) => el.isFormValid);
  const isShowAll = showInfo?.length === data?.length;

  const handleStepClick = async (idx: number) => {
    if (
      currentStep !== null &&
      data[currentStep]?.onNext &&
      currentStep < idx
    ) {
      try {
        await data[currentStep].onNext();
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : error;
        toast.error(errorMessage as string);
        return;
      }
    }

    if (idx !== currentStep) {
      setValue('currentStep', idx);
      setNestedStep(0);
    }

    if (!data[idx]?.nestedContent?.length && !nestedStep) {
      setNestedStep(0);
    }

    if (
      !data[idx]?.formComponent &&
      nestedStep === null &&
      !data[idx]?.nestedContent?.length
    ) {
      if (handleAdd) handleAdd();
    }
  };

  return (
    <div className="flex w-full items-start justify-center">
      <div className="flex h-[calc(100vh-90px)] w-[477px] flex-col justify-between">
        <div className="flex max-h-[calc(100vh-150px)] flex-col justify-between gap-4">
          <div className="border-b-200 flex items-center justify-between border-b pb-4 text-gray-900">
            <Text value={page} style={TextStyle.BodySmSemiBold} />
            <Button
              variant="ghost"
              className="p-0"
              onClick={onClose}
              type="button"
            >
              <XMarkIcon aria-hidden="true" className="size-6" />
            </Button>
          </div>
          <div className="overflow-position flex flex-col gap-2 overflow-y-auto">
            {data.map((el, idx) => {
              const isNextStepDisabled = isEdit
                ? false
                : currentStep !== null
                  ? idx > currentStep && !data[currentStep]?.isFormValid
                  : idx === 0
                    ? false
                    : true;

              return (
                <div key={idx}>
                  <FormStepHeader
                    title={el.title}
                    hasAdd={el.hasAdd || false}
                    onAdd={() => {
                      if (el.onAdd) {
                        el.onAdd();
                      } else {
                        if (handleAdd) handleAdd();
                      }

                      if (idx === currentStep) {
                        setNestedStep(el.nestedContent?.length as number);
                      }
                    }}
                    onStepClick={async () => await handleStepClick(idx)}
                    stepIndex={idx}
                    info={el.info}
                    isStepActive={currentStep === idx}
                    hasDelete={el.hasDelete || false}
                    onDelete={() => {
                      if (el.onDelete) {
                        el.onDelete();
                        if (idx === currentStep) {
                          setNestedStep(0);
                        }
                      }
                    }}
                    currentStep={currentStep}
                    isShowAll={isShowAll}
                    nestedStep={nestedStep}
                    onNestedStepClick={handleNestedStepChange}
                    nestedContent={el.nestedContent}
                    data={data}
                    isStepDisabled={isNextStepDisabled}
                    hasCustomAddButtonText={el.hasCustomAddButtonText || ''}
                    showInfo={showInfo}
                    setShowInfo={setShowInfo}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <FormNavigation
          isPending={isPending}
          isFormValid={isCurrentStepValid}
          onNext={handleNext}
          onPrev={handlePrev}
          step={currentStep}
          isLastStep={currentStep === data.length - 1}
          isTheWholeFormValid={isTheWholeFormValid}
          onClose={onClose}
          onSaveDraft={
            hasDraft
              ? currentStep !== null
                ? data[currentStep].onNext
                : undefined
              : undefined
          }
          isEdit={!!isEdit}
          isShowAll={isShowAll}
        />
      </div>

      {currentStep !== null && (
        <div className="ml-4 h-[calc(100vh-90px)] w-[477px] rounded-2xl border border-gray-50 bg-gray-50 p-5 pr-[14px] shadow-lg">
          <div className="border-b-200 mb-4 flex items-center justify-between border-b pb-4">
            <Text
              style={TextStyle.BodySmSemiBold}
              value={
                nestedStep !== null &&
                data[currentStep]?.nestedContent?.[nestedStep]?.title
                  ? data[currentStep]?.nestedContent?.[nestedStep]?.title
                  : data[currentStep]?.title
              }
              className="max-w-[90%] truncate text-gray-900"
            />
            <Button
              variant="ghost"
              className="p-0"
              onClick={() => {
                setValue('currentStep', null);
                setNestedStep(null);
              }}
            >
              <XMarkIcon aria-hidden="true" className="size-6" />
            </Button>
          </div>
          <div className="overflow-position h-[calc(100vh-200px)] overflow-y-auto">
            {data[currentStep]?.formComponent ||
              (nestedStep !== null &&
                data[currentStep]?.nestedContent?.[nestedStep]?.formComponent)}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiStepForm;
