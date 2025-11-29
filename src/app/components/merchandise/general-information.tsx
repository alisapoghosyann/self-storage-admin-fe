import TextField from '@/app/elements/input/input';
import { Text, TextStyle } from '@/app/elements/typography/text';
import FileUpload from '@/app/reusable/file/file-upload';
import { isValidHttpUrl } from '@/helpers/check-valid-url';
import { useMemo } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const GeneralInformation = () => {
  const {
    register,
    formState: { errors },
    control,
    setValue,
    watch,
  } = useFormContext();

  const handleFileChange = (file: File[]) => {
    setValue('merchandiseImage', file, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const merchandiseImage = watch('merchandiseImage');
  const merchandiseImageUrl = watch('merchandiseImageUrl');

  const url = useMemo(() => {
    if (!merchandiseImage || !merchandiseImage.length) {
      return merchandiseImageUrl || '';
    }
    const isUrl = isValidHttpUrl(merchandiseImage);

    return isUrl ? merchandiseImage : URL?.createObjectURL(merchandiseImage[0]);
  }, [merchandiseImageUrl, merchandiseImage]);

  return (
    <div className="flex flex-col gap-7">
      <div className="flex max-w-[550px] flex-col gap-4">
        <Controller
          name="merchandiseImage"
          control={control}
          render={({ field }) => {
            return (
              <div>
                <FileUpload
                  acceptedTypes={{ 'image/*': [] }}
                  maxFiles={1}
                  onFilesChange={handleFileChange}
                  className="max-w-content flex h-[200px] max-h-[300px] w-full items-start justify-center overflow-hidden"
                  files={field.value}
                  placeholder="Insert Image"
                  value="Image"
                  isRequired
                  currentImageUrl={url}
                />
                {errors.merchandiseImage?.message && (
                  <Text
                    style={TextStyle.BodySmRegular}
                    value={errors.merchandiseImage?.message as string}
                    className="text-red-600"
                  />
                )}
              </div>
            );
          }}
        />
        <TextField
          {...register('name')}
          placeholder="Name"
          id="name"
          label="Name"
          maxLength={50}
          isRequired
          error={errors.name?.message as string}
        />
      </div>
    </div>
  );
};

export default GeneralInformation;
