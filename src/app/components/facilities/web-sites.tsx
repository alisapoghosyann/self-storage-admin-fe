import { Controller, FormProvider, useForm } from 'react-hook-form';
import FormPersist from '@/app/reusable/form-persist';
import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import SelectFacility from '@/app/reusable/facility-select';
import FileUpload, { FileUploadProps } from '@/app/reusable/file/file-upload';
import { useCreateWebsite } from '@/api/website/create';
import { toast } from 'react-toastify';
import { yupResolver } from '@hookform/resolvers/yup';
import { createWebSiteValidationSchema } from './validation';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { getFileUploadUrl } from '@/helpers/get-image-url';
import { ISelectedFacility } from '@/types/data-types/data';

const WebSitesForm = ({
  handleNewWebsiteCreated,
  isEdit,
  closeWebsiteForm,
}: {
  isEdit?: boolean;
  handleNewWebsiteCreated?: (website: { value: string; label: string }) => void;
  closeWebsiteForm: () => void;
}) => {
  const { mutateAsync: createWebsite } = useCreateWebsite();
  const localWebsiteUrlForm = localStorage.getItem('websiteUrlForm');

  const methods = useForm({
    resolver: yupResolver(createWebSiteValidationSchema),
    mode: 'onBlur',
    defaultValues: localWebsiteUrlForm ? JSON.parse(localWebsiteUrlForm) : {},
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = methods;

  const onSubmit = async ({
    url,
    recipientEmail,
    senderEmail,
    facilityIds,
  }: {
    url: string;
    recipientEmail: string;
    senderEmail: string;
    facilityIds: ISelectedFacility[];
  }) => {
    const data = {
      url: url,
      recipientEmail: recipientEmail,
      senderEmail: senderEmail,
      facilityIds,
    };
    try {
      const response = await createWebsite({ data });
      handleNewWebsiteCreated?.({
        value: String(response),
        label: data?.url,
      });
      closeWebsiteForm();
      toast.success('Website url created successfully!');
      localStorage.removeItem('websiteUrlForm');
    } catch (error) {
      const errorMessage = (error as { message: string }).message;
      toast.error(errorMessage || 'Something went wrong');
    }
  };

  const validFile = (value: unknown[] = []): unknown[] => {
    return Array.isArray(value) && value[0] instanceof File ? value : [];
  };

  return (
    <div>
      <FormProvider {...methods}>
        {!isEdit && <FormPersist formKey="websiteUrlForm" />}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-[calc(100vh-190px)] flex-col justify-between"
        >
          <div className="flex h-[calc(100vh-220px)] flex-col gap-4 overflow-y-auto">
            <SelectFacility page="Website" isEdit={isEdit} />
            <TextField
              {...register('url')}
              isRequired
              id="url"
              label="Website URL"
              placeholder="Group Name"
              error={errors.url?.message as string}
              tooltipMessage="Users will contact you through the 'Contact Us' form, and you'll receive their messages at this email address."
            />
            <TextField
              {...register('recipientEmail')}
              isRequired
              id="recipientEmail"
              label="Recipient Email Address"
              placeholder="Recipient Email Address"
              error={errors.recipientEmail?.message as string}
              tooltipMessage="This is the email address from which your system will send emails to users, such as notifications or confirmations."
            />
            <TextField
              {...register('senderEmail')}
              isRequired
              id="senderEmail"
              label="Sender Email Address"
              placeholder="Sender Email Address"
              error={errors.senderEmail?.message as string}
              tooltipMessage="Small icon that will be displayed in the browser tab when users visit your website. Typically, this is a 16x16 or 32x32 pixel image in .ico, .png, or .svg format."
            />
            <Controller
              name="Favicon"
              render={({ field }) => (
                <FileUpload
                  acceptedTypes={{ 'image/*': [] }}
                  maxFiles={1}
                  currentImageUrl={getFileUploadUrl(field?.value)}
                  onFilesChange={(files: File[]) => {
                    field.onChange(files);
                  }}
                  containerClassName="w-full"
                  className="max-w-content flex h-[200px] max-h-[300px] w-full items-start justify-center overflow-hidden"
                  files={validFile(field.value) as FileUploadProps['files']}
                  placeholder="Insert Image"
                  value="Favicon"
                />
              )}
            />
          </div>
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              disabled={!isValid}
              className="flex h-12 w-[106px] items-center justify-center"
            >
              <Text style={TextStyle.BodySmBold} value="Create" />
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default WebSitesForm;
