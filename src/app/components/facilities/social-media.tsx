'use client';
import Button from '@/app/elements/button/button';
import {
  FormProvider,
  Controller,
  useFormContext,
  useFieldArray,
} from 'react-hook-form';
import Accordion from '@/app/reusable/accordion';
import TextTick from '@/app/reusable/text-tick';
import XMarkIcon from '@/assets/icons/close.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import TextField from '@/app/elements/input/input';
import AddIcon from '@/assets/icons/plus.svg';
import DeleteIcon from '@/assets/icons/subtraction.svg';
import { twMerge } from 'tailwind-merge';

const SocialMedia = ({
  accordionIndex,
  currentAccordionIndex,
  setCurrentAccordionIndex,
  isOpenAll,
  disabled,
  getPlatformFromURL,
}: {
  accordionIndex: number;
  currentAccordionIndex: number;
  setCurrentAccordionIndex: (id: number) => void;
  isOpenAll: boolean;
  disabled?: boolean | undefined;
  getPlatformFromURL: (url: string) => string;
}) => {
  const methods = useFormContext();
  const socialMedia = methods.watch('socialMedia');
  const {
    fields: socialMediaFields,
    insert,
    remove,
  } = useFieldArray({
    name: 'socialMedia',
    control: methods.control,
  });
  const hasValidationErrorForSocialMedia = Object.keys(
    methods.formState.errors,
  ).includes('socialMedia');

  const handleAddField = (index: number) => {
    insert(index + 1, { url: '' });
  };

  const handleDeleteField = (indexToDelete: number) => {
    remove(indexToDelete);
  };

  const handleChangeUrl = (index: number, value: string) => {
    methods.setValue(`socialMedia[${index}].url`, value);
  };

  const isValidSocialMedia = socialMedia?.some(
    ({ url }: { url: string }) => url.trim() !== '',
  );

  return (
    <FormProvider {...methods}>
      <Accordion
        title="Social Media"
        openToRight={true}
        className="border-0 border-inherit"
        showWarning={hasValidationErrorForSocialMedia}
        accordionIndex={accordionIndex}
        currentAccordionIndex={currentAccordionIndex}
        setCurrentAccordionIndex={setCurrentAccordionIndex}
        isOpenAll={isOpenAll}
        classNameForButton="items-start h-auto min-h-14 py-4"
        disabled={disabled}
        headerContent={
          isValidSocialMedia ? (
            <div className="headerContent flex flex-col items-start gap-1 rounded-2xl bg-white p-4">
              {socialMedia &&
                socialMedia.length > 0 &&
                socialMedia.map(({ url }: { url: string }, index: number) => (
                  <div
                    key={index}
                    className="flex h-auto max-w-[347px] items-center gap-1 whitespace-pre"
                  >
                    <Text
                      style={TextStyle.BodyBaseLargeSemibold}
                      className="text-nowrap text-gray-900"
                      value={`${getPlatformFromURL(url)}`}
                    />
                    <Text
                      style={TextStyle.BodyBaseLarge}
                      className="truncate text-gray-600"
                      value={socialMedia[index].url}
                    />
                  </div>
                ))}
            </div>
          ) : null
        }
      >
        {({ close }) => (
          <div className="fixed top-[45px] h-[calc(100vh-90px)] w-[477px] rounded-2xl border border-gray-50 bg-gray-50 p-5 shadow-lg">
            <div className="border-b-200 mb-4 flex items-center justify-between border-b pb-4">
              <TextTick text="Social Media" additionalClassName="bg-gray-50" />
              <Button
                variant="ghost"
                className="disclosure-close-button p-0"
                type="button"
                onClick={() => close()}
              >
                <XMarkIcon
                  aria-hidden="true"
                  className="size-6 text-gray-900"
                />
              </Button>
            </div>
            <div className="overflow-position flex h-[calc(100vh-200px)] flex-col items-start gap-2 overflow-auto">
              <div className="flex items-center gap-1">
                <Text
                  style={TextStyle.BodySmMedium}
                  className="truncate text-gray-600"
                  value={'URL'}
                />
                <span className="text-red-600">*</span>
              </div>
              <div className="flex w-full max-w-[550px] flex-col gap-4">
                {socialMediaFields.map((field, index) => {
                  const errors = methods.formState.errors?.socialMedia as
                    | Record<number, Record<string, { message: string }>>
                    | undefined;
                  return (
                    <div
                      key={field.id}
                      className="flex items-center justify-between gap-2"
                    >
                      <Controller
                        name={`socialMedia[${index}].url`}
                        control={methods.control}
                        render={({ field: controllerField }) => {
                          return (
                            <TextField
                              {...controllerField}
                              placeholder="Social Media URL"
                              id={`url_${field.id}`}
                              onChange={(e) =>
                                handleChangeUrl(index, e.target.value)
                              }
                              className="w-full min-w-[341px] max-w-[389px] font-medium"
                              error={errors?.[index]?.url?.message as string}
                            />
                          );
                        }}
                      />
                      <Button
                        className="bg-inherit p-2 text-inherit hover:!shadow-none focus-visible:border-0 focus-visible:outline-none active:border-0"
                        onClick={() => handleAddField(index)}
                        type="button"
                        disabled={!methods.formState.isValid}
                      >
                        <AddIcon
                          className={twMerge(
                            'hover:cursor-pointer',
                            `${errors?.[index]?.url?.message ? 'mb-6' : 'mb-0'}`,
                          )}
                        />
                      </Button>
                      <Button
                        disabled={socialMediaFields.length <= 1}
                        onClick={() => handleDeleteField(index)}
                        className="bg-inherit p-2 text-inherit hover:!shadow-none focus-visible:border-0 focus-visible:outline-none active:border-0"
                      >
                        <DeleteIcon
                          className={twMerge(
                            'hover:cursor-pointer',
                            `${errors?.[index]?.url?.message ? 'mb-6' : 'mb-0'}`,
                          )}
                        />
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Accordion>
    </FormProvider>
  );
};
export default SocialMedia;
