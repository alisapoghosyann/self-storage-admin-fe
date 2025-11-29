'use client';
import Button from '@/app/elements/button/button';
import { FormProvider, Controller, useFormContext } from 'react-hook-form';
import Accordion from '@/app/reusable/accordion';
import TextTick from '@/app/reusable/text-tick';
import XMarkIcon from '@/assets/icons/close.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import WorkingHoursField from '@/app/reusable/facilities/working-hours';
import {
  FormValues,
  WorkginHour,
  WorkingHoursError,
} from '@/types/time-slot/type';

const WorkingHours = ({
  accordionIndex,
  currentAccordionIndex,
  setCurrentAccordionIndex,
  isOpenAll,
  disabled,
}: {
  accordionIndex: number;
  currentAccordionIndex: number;
  setCurrentAccordionIndex: (id: number) => void;
  isOpenAll: boolean;
  disabled?: boolean | undefined;
}) => {
  const methods = useFormContext();
  const workingHours = methods.watch('workingHours') as WorkginHour[];
  const hasValidationErrors = Object.keys(methods.formState.errors).length > 0;
  return (
    <FormProvider {...methods}>
      <Accordion
        title="Working Hours"
        openToRight={true}
        className="border-0 border-inherit"
        showWarning={hasValidationErrors}
        accordionIndex={accordionIndex}
        currentAccordionIndex={currentAccordionIndex}
        setCurrentAccordionIndex={setCurrentAccordionIndex}
        classNameForButton="items-start h-auto min-h-14 py-4"
        isOpenAll={isOpenAll}
        disabled={disabled}
        headerContent={
          workingHours?.some((day) => !!day.openingHours?.length) ? (
            <div className="headerContent flex flex-col items-start gap-2 rounded-2xl bg-white p-4">
              {workingHours.map((dayData) => {
                const hours = dayData.openingHours.map(
                  (hour) => `${hour.from}-${hour.to}`,
                );
                return dayData?.openingHours?.length ? (
                  <div
                    key={dayData.dayOfWeek}
                    className="flex max-w-[360px] gap-1"
                  >
                    <Text
                      style={TextStyle.BodyBaseLargeSemibold}
                      className="text-nowrap text-gray-900"
                      value={`${dayData.dayOfWeek}:`}
                    />
                    <Text
                      style={TextStyle.BodyBaseLarge}
                      className="text-gray-600"
                      value={`${hours.join(', ')}`}
                    />
                  </div>
                ) : (
                  <span hidden key={dayData.dayOfWeek}></span>
                );
              })}
            </div>
          ) : null
        }
      >
        {({ close }) => (
          <div className="fixed top-[45px] z-10 h-[calc(100vh-90px)] w-[477px] rounded-2xl border border-gray-50 bg-gray-50 p-5 shadow-lg">
            <div className="border-b-200 flex items-center justify-between border-b pb-4">
              <TextTick text="Working Hours" additionalClassName="bg-gray-50" />
              <Button
                variant="ghost"
                className="disclosure-close-button p-0"
                onClick={() => close()}
                type="button"
              >
                <XMarkIcon
                  aria-hidden="true"
                  className="size-6 text-gray-900"
                />
              </Button>
            </div>
            <div className="overflow-position flex h-[calc(100vh-180px)] max-w-[550px] flex-col gap-4 overflow-y-auto">
              <Controller
                name="workingHours"
                control={methods.control}
                render={({ field }) => (
                  <div>
                    <WorkingHoursField
                      value={workingHours as FormValues[]}
                      onChange={field.onChange}
                      errors={methods.formState.errors as WorkingHoursError}
                    />
                    {methods.formState.errors.workingHours?.message && (
                      <Text
                        style={TextStyle.BodySmallRegular}
                        value={
                          methods.formState.errors.workingHours
                            .message as string
                        }
                        className="text-red-600"
                      />
                    )}
                  </div>
                )}
              />
            </div>
          </div>
        )}
      </Accordion>
    </FormProvider>
  );
};
export default WorkingHours;
