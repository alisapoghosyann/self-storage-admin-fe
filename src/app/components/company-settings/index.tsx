'use client';
import Button from '@/app/elements/button/button';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { validationSchema } from './validation';
import FileUpload from '@/app/reusable/file/file-upload';
import TextField from '@/app/elements/input/input';
import { useCompanySettings } from '@/api/company-settings';
import Spinner from '@/app/reusable/spinner';
import { useCompanySettingsEdit } from '@/api/company-settings/edit';
import { Text, TextStyle } from '@/app/elements/typography/text';

export interface ICompanySettings {
  companyName: string;
  companyLogo?: File[] | string;
}

const CompanyProfile = () => {
  const { data, isLoading, refetch } = useCompanySettings();
  const { mutateAsync: editCompany } = useCompanySettingsEdit();
  const methods = useForm({
    resolver: yupResolver<ICompanySettings>(validationSchema),
    values: {
      companyName: data?.companyName || '',
      companyLogo: data?.companyLogo || '',
    },
  });
  const {
    handleSubmit,
    control,
    formState: { errors, isValid },
  } = methods;

  const onSubmit = async (data: ICompanySettings) => {
    const payload = {
      name: data.companyName,
      companyImage: data.companyLogo,
    };
    await editCompany(payload);
    refetch();
  };

  const isDisabled =
    !isValid ||
    (data?.companyLogo == methods.watch('companyLogo') &&
      data?.companyName == methods.watch('companyName'));

  return (
    <FormProvider {...methods}>
      <Text
        className="mb-7 text-gray-900"
        value="Company Information"
        style={TextStyle.BodyBaseLargeMedium}
      />
      {isLoading ? (
        <Spinner />
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex w-full max-w-[671px] flex-col items-start gap-5"
        >
          <TextField
            {...methods.register('companyName')}
            placeholder="Test Company Name"
            id="companyName"
            label="Company Name"
            isRequired
            className="w-full"
            maxLength={150}
            error={errors.companyName?.message}
          />

          <Controller
            name="companyLogo"
            control={control}
            render={({ field }) => (
              <FileUpload
                acceptedTypes={{ 'image/*': [] }}
                maxFiles={1}
                currentImageUrl={
                  field.value && typeof field.value == 'string'
                    ? field.value
                    : ''
                }
                onFilesChange={(files: File[]) => {
                  field.onChange(files);
                }}
                containerClassName="w-full"
                className="max-w-content flex h-[200px] max-h-[300px] w-full items-start justify-center overflow-hidden"
                files={field.value as File[]}
                placeholder="Insert Image"
                value="Company Logo"
              />
            )}
          />
          {errors.companyLogo && (
            <span className="text-sm text-red-600">
              {errors.companyLogo.message}
            </span>
          )}

          <div className="flex items-center gap-4 self-end">
            <Button disabled={isDisabled} variant="primary" type="submit">
              Update
            </Button>
          </div>
        </form>
      )}
    </FormProvider>
  );
};

export default CompanyProfile;
