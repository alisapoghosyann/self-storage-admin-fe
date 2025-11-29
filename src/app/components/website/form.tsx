import { useSearchParams } from 'next/navigation';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import { toast } from 'react-toastify';
import SelectFacility from '@/app/reusable/facility-select';
import { validationSchema } from './validation';
import { twMerge } from 'tailwind-merge';
import FormPersist from '@/app/reusable/form-persist';
import { useGetWebsiteById } from '@/api/website/get';
import { useUpdateWebsite } from '@/api/website/update';
import { useCreateWebsite } from '@/api/website/create';
import { IWebsiteRequest } from '@/types/data-types/website';
import FileUpload from '@/app/reusable/file/file-upload';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Spinner from '@/app/reusable/spinner';
import { useEffect } from 'react';

const WebsiteForm = ({
  onClose,
  height,
  isEdit,
}: {
  onClose: () => void;
  height?: string;
  isEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const id = Number(searchParams.get('id'));
  const queryClient = useQueryClient();
  const { data: websiteData, isLoading } = useGetWebsiteById({
    id: id,
  });
  const { mutateAsync: updateWebsite, isPending: isUpdating } =
    useUpdateWebsite();
  const { mutateAsync: createWebsite, isPending: isCreating } =
    useCreateWebsite();

  if (!websiteData) {
    localStorage.removeItem('websiteForm');
  }

  const methods = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur',
    defaultValues: JSON.parse(localStorage.getItem('websiteForm') || '{}'),
    values: websiteData,
  });

  const {
    formState: { errors, isValid },
  } = methods;

  const { register, handleSubmit, reset } = methods;

  const onSubmit = async (formData: IWebsiteRequest) => {
    const { facilityIds, recipientEmail, senderEmail, url, faviconImage } =
      formData;
    const updatedFormData = {
      id,
      recipientEmail,
      senderEmail,
      url,
      facilityIds,
      faviconImage,
    } as IWebsiteRequest;

    try {
      if (id) {
        await updateWebsite({ data: updatedFormData });
      } else {
        await createWebsite({ data: updatedFormData });
      }

      reset();
      localStorage.removeItem('websiteForm');
      toast.success(
        id ? 'Website updated successfully!' : 'Website created successfully!',
      );
      onClose();
      await queryClient.invalidateQueries([
        'websites',
      ] as InvalidateQueryFilters);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage as string);
    }
  };
  useEffect(() => {
    return () => {
      reset();
    };
  }, [reset]);

  return (
    <div className="h-full">
      {isLoading ? (
        <div className="mt-40 flex h-full items-center justify-center">
          <Spinner />
        </div>
      ) : (
        <FormProvider {...methods}>
          {!isEdit && <FormPersist formKey="websiteForm" />}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex h-full flex-col justify-between gap-4"
          >
            <div
              className={twMerge(
                'overflow-position flex flex-col gap-4 overflow-y-auto',
                height ?? 'h-[calc(100vh-226px)]',
              )}
            >
              <SelectFacility page="Website" isEdit={isEdit} />
              <TextField
                {...register('url')}
                isRequired
                id="url"
                label="Website URL"
                placeholder="Enter Website URL"
                error={errors?.url?.message as string}
              />
              <TextField
                {...register('recipientEmail')}
                isRequired
                id="recipientEmail"
                label="Recipient Email Address"
                placeholder="Recipient Email Address"
                error={errors.recipientEmail?.message as string}
              />
              <TextField
                {...register('senderEmail')}
                isRequired
                id="senderEmail"
                label="Sender Email Address"
                placeholder="Sender Email Address"
                error={errors.senderEmail?.message as string}
              />
              <Controller
                name="faviconImage"
                control={methods.control}
                render={({ field, formState }) => (
                  <>
                    <FileUpload
                      acceptedTypes={{ 'image/*': [] }}
                      maxFiles={1}
                      currentImageUrl={field.value}
                      onFilesChange={(files: File[]) => {
                        field.onChange(files);
                      }}
                      className="max-w-content flex h-[200px] max-h-[300px] w-full items-start justify-center overflow-hidden"
                      files={field.value}
                      placeholder="Insert Image"
                      value="Favicon Image"
                    />
                    {errors.faviconImage?.message && (
                      <Text
                        style={TextStyle.BodySmallRegular}
                        value={formState.errors.faviconImage?.message as string}
                        className="text-red-600"
                      />
                    )}
                  </>
                )}
              />
            </div>
            <div className="flex justify-end">
              <Button
                type="submit"
                className="flex w-[109px] items-center justify-center py-4"
                variant={isUpdating || isCreating ? 'loading' : 'primary'}
                disabled={isUpdating || isCreating || !isValid}
              >
                {id ? 'Update' : 'Create'}
              </Button>
            </div>
          </form>
        </FormProvider>
      )}
    </div>
  );
};

export default WebsiteForm;
