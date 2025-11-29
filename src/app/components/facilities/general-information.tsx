'use client';

import Button from '@/app/elements/button/button';
import { FormProvider, useFormContext } from 'react-hook-form';
import Accordion from '@/app/reusable/accordion';
import TextTick from '@/app/reusable/text-tick';
import XMarkIcon from '@/assets/icons/close.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import PhoneNumber from '../../reusable/phone-number/phone-number';
import { FacilityFormValues } from '@/types/time-slot/type';
import Content from './content';
import { twMerge } from 'tailwind-merge';
import { getFileUploadUrl } from '@/helpers/get-image-url';

type PhoneNumber = {
  id?: number;
  phoneCountryCode?: number | string | null;
  phoneNumber?: string;
  extension?: number | null;
  SMSCapable?: boolean | null;
};
const GeneralInformation = ({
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
  const [uploadedLogo, setUploadedLogo] = useState<File | null>(null);
  const methods = useFormContext<FacilityFormValues>();

  const facilityAddress = methods.watch('facilityAddress') as unknown as {
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
  };

  const hasValidationErrorsForGeneralInformation =
    Object.keys(methods.formState.errors).includes('facilityName') ||
    Object.keys(methods.formState.errors).includes('facilityAddress') ||
    Object.keys(methods.formState.errors).includes('phoneNumbers');

  const facilityName = methods.watch('facilityName');
  const phoneNumbers = methods.watch('phoneNumbers');
  const facilityLogoImageUrl = methods.watch('facilityLogoImageUrl');

  const logoURL = useMemo(() => {
    if (uploadedLogo) {
      return URL.createObjectURL(uploadedLogo);
    }
    return null;
  }, [uploadedLogo]);

  const handleSetUploadedLogo = (data: File) => {
    setUploadedLogo(data);
  };
  return (
    <FormProvider {...methods}>
      <Accordion
        title="General Information"
        openToRight={true}
        className="!overflow-x-visible border-0 border-inherit"
        showWarning={hasValidationErrorsForGeneralInformation}
        currentAccordionIndex={currentAccordionIndex}
        accordionIndex={accordionIndex}
        setCurrentAccordionIndex={setCurrentAccordionIndex}
        isOpenAll={isOpenAll}
        classNameForButton="items-start h-auto min-h-14 py-4"
        disabled={disabled}
        headerContent={
          logoURL ||
          facilityName ||
          facilityAddress?.streetAddress ||
          (phoneNumbers &&
            phoneNumbers.length > 0 &&
            phoneNumbers.some((item: PhoneNumber) => !!item.phoneNumber)) ? (
            <div className="headerContent flex items-start gap-5 rounded-2xl bg-white p-4">
              {logoURL || facilityLogoImageUrl ? (
                <Image
                  src={
                    facilityLogoImageUrl
                      ? facilityLogoImageUrl
                      : uploadedLogo
                        ? getFileUploadUrl(uploadedLogo)
                        : ''
                  }
                  alt={uploadedLogo?.name || 'Uploaded Image'}
                  className="h-[120px] w-[120px] rounded-xl object-cover"
                  width={120}
                  height={120}
                />
              ) : (
                ''
              )}
              <div
                className={twMerge(
                  'flex w-full flex-col items-start gap-2',
                  !(logoURL || facilityLogoImageUrl)
                    ? 'max-w-full'
                    : 'max-w-[228px]',
                )}
              >
                {facilityName && (
                  <div className="flex max-w-full gap-1">
                    <Text
                      style={TextStyle.BodyBaseLargeSemibold}
                      className="text-nowrap text-gray-900"
                      value={'Facility Name:'}
                    />
                    <Text
                      style={TextStyle.BodyBaseLarge}
                      className="text-gray-600"
                      value={facilityName}
                    />
                  </div>
                )}
                {facilityAddress?.streetAddress && (
                  <div className="flex max-w-full gap-1">
                    <Text
                      style={TextStyle.BodyBaseLargeSemibold}
                      className="text-nowrap text-gray-900"
                      value={'Facility Address:'}
                    />
                    <Text
                      style={TextStyle.BodyBaseLarge}
                      className="text-gray-600"
                      value={`${facilityAddress?.streetAddress}, ${facilityAddress?.city}, ${facilityAddress.state}, ${facilityAddress.postalCode}`}
                    />
                  </div>
                )}
                {Array.isArray(phoneNumbers) &&
                  phoneNumbers.some(({ phoneNumber }) => phoneNumber) && (
                    <div className="max-w-full">
                      {phoneNumbers.map((_, index) => {
                        return (
                          <div key={index}>
                            {index === 0 ? (
                              <div className="flex flex-col">
                                <Text
                                  style={TextStyle.BodyBaseLargeSemibold}
                                  className="text-nowrap text-gray-900"
                                  value={'Primary Phone Number:'}
                                />
                                <Text
                                  style={TextStyle.BodyBaseLarge}
                                  className="text-wrap text-gray-600"
                                  value={phoneNumbers[0].phoneNumber as string}
                                />
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                      <div className="flex">
                        {phoneNumbers.length > 1 && (
                          <>
                            <Text
                              style={TextStyle.BodyBaseLargeSemibold}
                              className="text-nowrap text-gray-900"
                              value={'Phone Number:'}
                            />
                            <Text
                              style={TextStyle.BodyBaseLarge}
                              className="text-wrap text-gray-600"
                              value={phoneNumbers
                                ?.map(({ phoneNumber }, index) =>
                                  index !== 0 ? phoneNumber : null,
                                )
                                .filter(Boolean)
                                .join(', ')}
                            />
                          </>
                        )}
                      </div>
                    </div>
                  )}
              </div>
            </div>
          ) : null
        }
      >
        {({ close }) => (
          <div className="fixed top-[45px] z-10 h-[calc(100vh-90px)] w-[479px] !overflow-x-visible rounded-2xl border border-gray-50 bg-gray-50 p-5 shadow-lg">
            <div className="border-b-200 mb-4 flex items-center justify-between border-b pb-4">
              <TextTick
                text="General Information"
                additionalClassName="bg-gray-50"
              />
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
            <Content handleSetUploadedLogo={handleSetUploadedLogo} />
          </div>
        )}
      </Accordion>
    </FormProvider>
  );
};

export default GeneralInformation;
