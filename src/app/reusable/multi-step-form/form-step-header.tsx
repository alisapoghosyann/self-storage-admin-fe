import { Text, TextStyle } from '@/app/elements/typography/text';
import Button from '@/app/elements/button/button';
import ChevronDown from '@/assets/icons/chevron-bottom.svg';
import ChevronRight from '@/assets/icons/chevron-right.svg';
import Check from '@/app/elements/check/check';
import { FormStep, InfoArray, NestedContent } from '@/types/data-types/data';
import PlusIcon from '@/assets/icons/blue-plus.svg';
import { twMerge } from 'tailwind-merge';
import NestedContentSection from './nested-content';
import { Dispatch, SetStateAction } from 'react';
import Image from 'next/image';
import { useReservationStore } from '@/store/zustand/reservations';

type FormStepHeaderProps = {
  title: string;
  hasAdd: boolean;
  onAdd: () => void;
  onStepClick: () => Promise<void>;
  isStepActive: boolean;
  hasDelete: boolean;
  onDelete?: () => void;
  nestedStep: number | null;
  onNestedStepClick: (nestedIdx: number) => void;
  nestedContent?: NestedContent[] | undefined;
  info?: InfoArray;
  data: FormStep[];
  stepIndex: number;
  isStepDisabled: boolean | null | number;
  showInfo: null | number[];
  setShowInfo: Dispatch<SetStateAction<null | number[]>>;
  hasCustomAddButtonText?: string;
  isShowAll?: boolean;
  currentStep: number | null;
};

const FormStepHeader: React.FC<FormStepHeaderProps> = ({
  title,
  hasAdd,
  onAdd,
  onStepClick,
  isStepActive,
  hasDelete,
  onDelete,
  nestedContent,
  onNestedStepClick,
  nestedStep,
  info,
  data,
  stepIndex,
  isStepDisabled,
  showInfo,
  setShowInfo,
  hasCustomAddButtonText,
  isShowAll,
  currentStep,
}) => {
  const { isDisabled } = useReservationStore();

  const handleStepClick = async () => {
    if (showInfo?.includes(stepIndex) && !isShowAll) {
      setShowInfo(null);
    } else {
      await onStepClick();
      setShowInfo([stepIndex]);
    }
  };

  const isStepClickable = () => {
    if (currentStep === stepIndex || (stepIndex === 0 && currentStep === null))
      return true;
    if (currentStep !== null && currentStep < stepIndex) {
      for (let i = 0; i < stepIndex; i++) {
        if (!data[i].isFormValid) {
          return false;
        }
      }
    }
    return true;
  };
  const getStepVariant = (index: number) => {
    const step = data[index];

    const stepError = step.error;
    const stepIsValid = step.isFormValid;

    if (stepError) {
      return 'error';
    }

    if (!stepIsValid && !isStepActive) {
      return 'secondary';
    }

    if (isStepActive && !stepIsValid) {
      return 'active';
    }
    if (!isStepClickable() && currentStep === null) {
      return 'secondary';
    }

    if (stepIsValid) {
      return 'checked';
    }
  };

  const currentVariant = getStepVariant(stepIndex);
  const isShow = showInfo?.includes(stepIndex);

  return (
    <div
      className={twMerge(
        'group flex cursor-pointer flex-col items-end gap-2 rounded-2xl px-[17px] py-[14px]',
        isStepActive || isShow ? 'bg-gray-50' : '',
        (isStepDisabled && !isShow) ||
          (isDisabled && !isStepActive) ||
          !isStepClickable()
          ? 'pointer-events-none opacity-50'
          : '',
      )}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('.prevent-toggle')) {
          return;
        }

        handleStepClick();
      }}
    >
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <Check variant={currentVariant} />
          <Text
            value={title}
            style={TextStyle.BodySmMedium}
            className="text-gray-600"
          />
          {hasAdd && (
            <Button
              variant="ghost"
              className="prevent-toggle p-0"
              onClick={async () => {
                await onStepClick();
                onAdd();
              }}
              type="button"
            >
              <span className="flex items-center gap-1 text-sm font-semibold text-primary-600">
                <PlusIcon /> Add
              </span>
            </Button>
          )}
        </div>
        <div className="flex items-center gap-3">
          {hasDelete && (
            <Button
              onClick={onDelete}
              variant="ghost"
              className="prevent-toggle p-0 group-hover:block"
            >
              <Text
                style={TextStyle.BodySmMedium}
                className="text-red-600"
                value="Delete"
              />
            </Button>
          )}
          {isShow ? <ChevronRight /> : <ChevronDown />}
        </div>
      </div>
      {isShow && Array.isArray(info) && info.find((elem) => elem.value) && (
        <div
          className={twMerge(
            'ml-5 mt-2 flex w-full max-w-[419px] items-start gap-3 self-center overflow-hidden rounded-xl bg-white p-5',
            info.find((el) => el.img) ? 'flex-row' : 'flex-row',
          )}
        >
          {info?.find((el) => el.img) && (
            <div className="shrink-0">
              {info.map((el, idx) => {
                if (!el.img) return null;

                return (
                  <Image
                    key={idx}
                    src={el.img}
                    alt="Image"
                    className="h-full max-h-[120px] min-h-[40px] w-[120px] max-w-[120px] rounded-xl object-cover"
                    width={120}
                    height={120}
                  />
                );
              })}
            </div>
          )}
          <div className="flex flex-1 flex-col gap-2 break-all">
            {info?.map((el, idx) => {
              if (!el.value || el.img) return null;

              return (
                <div key={idx} className="flex gap-1">
                  <span className="text-base text-gray-600">
                    <span className="font-semibold text-gray-900">
                      {el.title}:{' '}
                    </span>
                    {el.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {nestedContent && isShow && (
        <NestedContentSection
          nestedContent={nestedContent}
          nestedStep={nestedStep}
          onNestedStepChange={onNestedStepClick}
        />
      )}
      {!!hasCustomAddButtonText && isShow && (
        <div className="mt-2 w-full">
          <Button
            variant="ghost"
            className="prevent-toggle p-0"
            onClick={async () => {
              await onStepClick();
              onAdd();
            }}
            type="button"
          >
            <span className="flex items-center gap-1 text-sm font-semibold text-primary-600">
              <PlusIcon /> {hasCustomAddButtonText}
            </span>
          </Button>
        </div>
      )}
    </div>
  );
};

export default FormStepHeader;
