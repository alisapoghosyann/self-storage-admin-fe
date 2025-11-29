'use client';
import Button from '@/app/elements/button/button';
import { useSearchParams } from 'next/navigation';
import SocialMedia from './social-media';
import WorkingHours from './working-hours';
import Website from './website';
import GeneralInformation from './general-information';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { FacilityFormValues } from '@/types/time-slot/type';
import { PhoneNumber } from '@/types/data-types/phone-number';
import { fileValidationSchema } from './validation';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import Spinner from '@/app/reusable/spinner';
import { RequestFacilityValues } from '@/types/data-types/facilities';
import { useCreateFacilities } from '@/api/facilities/create';
import { toast } from 'react-toastify';
import { useUpdateFacility } from '@/api/facilities/update-facilities';
import { useOneFacility } from '@/api/facilities/get';
import { convertFacilityData, createDefaultValues } from '@/helpers/facility';
import FormPersist from '@/app/reusable/form-persist';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';
import { getFacilities } from '@/api/facilities/lazy';
import { useSaveAllFacilitiesToDB } from '@/api/indexed-db/facilities';

const CreateFacility = ({
  onClose,
  isCreate = true,
  isEdit,
}: {
  onClose: () => void;
  isCreate: boolean;
  isEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const facilityId = searchParams.get('facilityId') || '';
  const { data: facilityData, isPending: isLoading } = useOneFacility({
    facilityId,
  });

  const { mutateAsync: createFacility, isPending } = useCreateFacilities();
  const { mutateAsync: updateFacility, isPending: isUpdating } =
    useUpdateFacility();
  const { mutateAsync: saveAllFacilitiesToDB } = useSaveAllFacilitiesToDB();

  const LocalForm = localStorage.getItem('createFacilityForm');

  const methods = useForm({
    mode: 'onBlur',
    resolver: yupResolver<FacilityFormValues>(fileValidationSchema),
    defaultValues: LocalForm
      ? JSON.parse(LocalForm || '{}')
      : createDefaultValues,
    values: facilityData && convertFacilityData(facilityData),
  });

  const queryClient = useQueryClient();

  const [currentAccordionIndex, setCurrentAccordionIndex] = useState(0);
  const [isOpenAll, setIsOpenAll] = useState(false);
  let sections = document.querySelectorAll('.disclosure-button-headless');
  function getPlatformFromURL(url: string): string {
    const platforms: Record<string, string> = {
      instagram: 'Instagram',
      facebook: 'Facebook',
      'business.google': 'Google My Business',
      'youtube.com': 'YouTube',
      youtube: 'YouTube',
      linkedin: 'LinkedIn',
      tiktok: 'TikTok',
      pinterest: 'Pinterest',
      yelp: 'Yelp',
      nextdoor: 'Nextdoor',
      'ads.google': 'Google Ads',
      'facebook.com/ads': 'Facebook Ads',
    };

    try {
      if (!/^https?:\/\//.test(url)) {
        url = 'https://' + url;
      }

      const domain = new URL(url).hostname.replace(/^www\./, '');
      for (const key in platforms) {
        if (domain.includes(key)) {
          return platforms[key] + ':';
        }
      }

      return 'Platform not recognized:';
    } catch {
      return '';
    }
  }

  const { handleSubmit } = methods;

  const onSubmit = async (formData: FacilityFormValues) => {
    const values = methods.getValues();
    try {
      const transformedData: RequestFacilityValues = {
        name: formData.facilityName,
        address: JSON.stringify({
          streetAddress: formData.facilityAddress.streetAddress,
          city: formData.facilityAddress.city || 'city',
          state: formData.facilityAddress.state || 'state',
          postalCode: formData.facilityAddress.postalCode || 'postalCode',
          country: formData.facilityAddress.country || 'country',
        }),
        hours: JSON.stringify(
          formData.workingHours?.flatMap((workingHour) =>
            workingHour.openingHours.map((hours) => ({
              weekday: workingHour.dayOfWeek as
                | 'MON'
                | 'TUE'
                | 'WED'
                | 'THU'
                | 'FRI'
                | 'SAT'
                | 'SUN',
              from: hours.from,
              to: hours.to,
            })),
          ) || [],
        ),
        social: formData.socialMedia.map((media) => ({
          name: getPlatformFromURL(media.url),
          url: media.url,
        })),
        facilityLogo: formData.facilityLogo?.[0] || null,
        phoneNumbers: values.phoneNumbers
          ?.filter((phone: IPhoneNumber) => phone.phoneNumber?.trim() !== '')
          .map((phone: IPhoneNumber) => ({
            phoneCountryCode: `+${phone.phoneCountryCode}`,
            phoneNumber: phone.phoneNumber,
            SMSCapable: phone.SMSCapable,
            extension: phone.extension,
          })),
      };
      const requestFormData = new FormData();
      Object.entries(transformedData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          if (value instanceof File || value instanceof Blob) {
            requestFormData.append(key, value);
          } else if (typeof value === 'object') {
            requestFormData.append(key, JSON.stringify(value));
          } else {
            requestFormData.append(key, String(value));
          }
        }
      });
      if (!isCreate) {
        await updateFacility({
          facilityId,
          data: requestFormData as unknown as RequestFacilityValues,
        });
        toast.success('Facility updated successfully!');
      } else {
        await createFacility({
          data: requestFormData as unknown as RequestFacilityValues,
        });
        toast.success('Facility created successfully!');
      }
      localStorage.removeItem('createFacilityForm');
      methods.reset();
      onClose();
      await queryClient.invalidateQueries([
        'facilityName',
      ] as InvalidateQueryFilters);

      const data = await getFacilities({ IsAllData: false });
      await saveAllFacilitiesToDB(data?.data || []);
      await queryClient.invalidateQueries([
        'allFacilities',
      ] as InvalidateQueryFilters);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage);
    }
  };

  const handleNext = async () => {
    if (!sections.length) {
      sections = document.querySelectorAll('.disclosure-button-headless');
    }

    if (currentAccordionIndex <= 3) {
      const element = sections[currentAccordionIndex] as HTMLElement;
      switch (currentAccordionIndex) {
        case 0: {
          element.click();
          break;
        }
        case 1: {
          const validated = await Promise.all([
            methods.trigger('facilityName'),
            methods.trigger('facilityLogo'),
            methods.trigger('facilityAddress'),
            methods.trigger('phoneNumbers'),
          ]);

          if (validated.every(Boolean)) element.click();
          break;
        }
        case 2: {
          const validated = await methods.trigger('workingHours');
          if (validated) element.click();
          break;
        }
        case 3: {
          const validated = await methods.trigger('socialMedia');
          if (validated) {
            const element = document.querySelector(
              '.disclosure-close-button',
            ) as HTMLElement;

            if (element) {
              element.click();
            }
            const newIndex = currentAccordionIndex + 1;
            setCurrentAccordionIndex(newIndex);
            const data = await methods.trigger();
            if (currentAccordionIndex === 3 && data) {
              setIsOpenAll(true);
            }
          }
          break;
        }
      }
    }
  };

  const handlePrev = () => {
    const prevElement = sections[currentAccordionIndex - 2] as HTMLElement;
    const prevIndex = currentAccordionIndex - 1;
    if (isOpenAll) {
      setIsOpenAll(false);
    }
    if (prevElement) {
      prevElement.click();
    }
    setCurrentAccordionIndex(prevIndex);
  };

  const handleAccordionClick = (id: number) => {
    if (isOpenAll) {
      setIsOpenAll(false);
      setCurrentAccordionIndex(id);
    } else {
      setCurrentAccordionIndex(id);
    }
  };

  const defineDisabled = (index: number) => {
    const formData = methods.watch();
    switch (index) {
      case 1: {
        return false;
      }
      case 2: {
        return !(
          !!formData.facilityName &&
          !!formData.facilityLogo &&
          formData.facilityAddress?.streetAddress &&
          Array.isArray(formData.phoneNumbers) &&
          formData?.phoneNumbers?.every(
            (phone: PhoneNumber) => phone.phoneNumber,
          )
        );
      }
      case 3: {
        return isCreate && currentAccordionIndex < 2;
      }
      case 4: {
        return isCreate && currentAccordionIndex < 3;
      }
    }
  };

  const defineDisabledForNextButton = (index: number) => {
    const formData = methods.watch();
    const errors = methods.formState.errors;
    const hasErrors = Object.keys(errors).length > 0;
    if (index === 1) {
      const hasEmptyPhoneNumber = Array.isArray(formData.phoneNumbers)
        ? formData.phoneNumbers.some(
            (phone: PhoneNumber): boolean =>
              (phone.phoneNumber?.length ?? 0) <= 17,
          )
        : true;

      const hasFacilityLogo = !!formData.facilityLogo;

      const hasEmptyFacilityAddress =
        formData?.facilityAddress &&
        Object.values(formData?.facilityAddress).some((value) => value === '');

      return (
        hasEmptyPhoneNumber ||
        !hasFacilityLogo ||
        hasEmptyFacilityAddress ||
        hasErrors
      );
    }
    if (index === 3) {
      const hasEmptySocialMediaURL = formData.socialMedia.some(
        (media: { url: string }) => media?.url === '',
      );
      return hasEmptySocialMediaURL || hasErrors;
    }
  };
  if (isUpdating || isPending) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex h-full flex-col justify-between"
      >
        {!isEdit && (
          <FormPersist
            formKey="createFacilityForm"
            exclude={['facilityLogo']}
          />
        )}
        <div className="flex h-full w-full flex-col gap-2">
          {!isCreate && isLoading ? (
            <div className="m-auto">
              <Spinner />
            </div>
          ) : (
            <div className="overflow-position flex h-full max-h-[750px] flex-col gap-4 overflow-y-auto">
              <GeneralInformation
                isOpenAll={isOpenAll}
                accordionIndex={1}
                currentAccordionIndex={currentAccordionIndex}
                setCurrentAccordionIndex={handleAccordionClick}
                disabled={defineDisabled(1)}
              />
              {isEdit && (
                <Website
                  isOpenAll={isOpenAll}
                  accordionIndex={2}
                  currentAccordionIndex={currentAccordionIndex}
                  setCurrentAccordionIndex={handleAccordionClick}
                  disabled={defineDisabled(2)}
                />
              )}
              <WorkingHours
                isOpenAll={isOpenAll}
                accordionIndex={isEdit ? 3 : 2}
                currentAccordionIndex={currentAccordionIndex}
                setCurrentAccordionIndex={handleAccordionClick}
                disabled={defineDisabled(isEdit ? 3 : 2)}
              />
              <SocialMedia
                accordionIndex={isEdit ? 4 : 3}
                isOpenAll={isOpenAll}
                currentAccordionIndex={currentAccordionIndex}
                setCurrentAccordionIndex={handleAccordionClick}
                disabled={defineDisabled(isEdit ? 4 : 3)}
                getPlatformFromURL={getPlatformFromURL}
              />
            </div>
          )}
          <div className="mt-auto flex w-[477px] justify-end gap-4">
            {currentAccordionIndex > 1 && (
              <Button
                disabled={isUpdating || isPending}
                type="button"
                onClick={handlePrev}
                className="h-12 border border-primary-600 bg-white px-7 py-2 text-sm/[22.4px] font-bold text-primary-600"
              >
                Previous
              </Button>
            )}
            {currentAccordionIndex <= 4 && !isOpenAll && (
              <Button
                disabled={
                  isUpdating ||
                  isPending ||
                  (!isEdit &&
                    defineDisabledForNextButton(currentAccordionIndex))
                }
                type="button"
                onClick={handleNext}
                variant={
                  !isEdit
                    ? isPending
                      ? 'loading'
                      : defineDisabledForNextButton(currentAccordionIndex)
                        ? 'disabled'
                        : 'primary'
                    : 'primary'
                }
                className="flex w-[109px] items-center justify-center px-7 py-[13px]"
              >
                Next
              </Button>
            )}
            {isOpenAll && (
              <Button
                disabled={isUpdating || isPending}
                type="submit"
                variant={isPending || isUpdating ? 'loading' : 'primary'}
                className="h-12 px-7 py-2 text-sm/[22.4px] font-bold"
              >
                {isCreate ? 'Create' : 'Update'}
              </Button>
            )}
          </div>
        </div>
      </form>
    </FormProvider>
  );
};
export default CreateFacility;
