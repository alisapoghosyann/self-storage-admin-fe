'use client';
import { Controller, useFormContext } from 'react-hook-form';
import { Text, TextStyle } from '@/app/elements/typography/text';
import TextField from '@/app/elements/input/input';
import FileUpload from '@/app/reusable/file/file-upload';
import { useCallback } from 'react';
import PhoneNumberByCountry from '../../reusable/phone-number/phone-number-by-country';
import { FacilityFormValues } from '@/types/time-slot/type';
import { memo } from 'react';
import FacilityAddressDropdown from './address';
import { PhoneNumber as IPhoneNumber } from '@/types/data-types/phone-number';

type FileUploadType = {
  facilityLogo: string;
  handleFileChange: (file: File[]) => void;
  field: {
    value: File[] | undefined | null;
    onChange: (files: File[]) => void;
  };
};

const FileUpoadMemo = memo(function FileUploadMemo({
  facilityLogo,
  handleFileChange,
  field,
}: FileUploadType) {
  return (
    <FileUpload
      acceptedTypes={{ 'image/*': [] }}
      currentImageUrl={facilityLogo ?? ''}
      maxFiles={1}
      onFilesChange={handleFileChange}
      className="max-w-content flex h-[200px] max-h-[300px] w-full items-start justify-center overflow-hidden"
      files={field.value}
    />
  );
});

interface ContentProps {
  handleSetUploadedLogo: (data: File) => void;
}

const Content = memo(function Content({ handleSetUploadedLogo }: ContentProps) {
  const methods = useFormContext<FacilityFormValues>();
  const { errors } = methods.formState;
  const facilityLogo = methods.watch('facilityLogoImageUrl');

  const handleFileChange = useCallback((file: File[]) => {
    handleSetUploadedLogo(file[0]);
    methods.setValue('facilityLogo', file);
  }, []);

  const phoneNumbers = methods.watch('phoneNumbers') || [
    {
      phoneCountryCode: 1,
      phoneNumber: '',
      extension: null,
      SMSCapable: false,
    },
  ];
  const handlePhoneNumberChange = (value: IPhoneNumber[]) => {
    methods.setValue('phoneNumbers', value);
  };

  return (
    <div className="overflow-position flex h-[calc(100vh-200px)] max-w-[552px] flex-col gap-4 overflow-y-auto pr-[2px]">
      <div className="flex flex-col gap-2">
        <Controller
          name="facilityLogo"
          control={methods.control}
          render={({ field }) => (
            <FileUpoadMemo
              facilityLogo={facilityLogo || ''}
              field={field}
              handleFileChange={handleFileChange}
            />
          )}
        />

        {errors.facilityLogo?.message && (
          <Text
            style={TextStyle.BodySmallRegular}
            value={errors.facilityLogo.message as string}
            className="text-red-600"
          />
        )}
      </div>
      <TextField
        {...methods.register('facilityName')}
        placeholder="Facility Name"
        id="facilityName"
        label="Facility Name"
        isRequired
        error={errors.facilityName?.message as string}
        maxLength={50}
      />
      <FacilityAddressDropdown />
      <PhoneNumberByCountry
        data={phoneNumbers}
        onChange={handlePhoneNumberChange}
        onTriger={() => methods.trigger('phoneNumbers')}
      />
    </div>
  );
});

export default Content;
