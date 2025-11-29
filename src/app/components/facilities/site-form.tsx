'use client';
import { useSearchParams } from 'next/navigation';
import { FormProvider, useForm } from 'react-hook-form';
import Button from '@/app/elements/button/button';
import Spinner from '@/app/reusable/spinner';
import { Text, TextStyle } from '@/app/elements/typography/text';
import XMarkIcon from '@/assets/icons/close.svg';
import WebSitesForm from './web-sites';
import FormPersist from '@/app/reusable/form-persist';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useWebsites } from '@/api/website';
import { useSetWebsite } from '@/api/website/facility';
import { websiteValidationSchema } from './validation';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'react-toastify';
import SelectField from '../units/select-field';

const SiteForm = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const facilityId = searchParams.get('facilityId');
  const [createNewWebsite, setCreateNewWebsite] = useState(false);
  const [createdNewWebsite, setCreatedNewWebsite] = useState<{
    value: string;
    label: string;
  } | null>(null);
  const { data: websites, isFetching, refetch } = useWebsites();
  const options =
    Array.isArray(websites?.data) &&
    websites?.data?.map((item: { id: number; url: string }) => ({
      value: String(item.id),
      label: item.url,
    }));

  const methods = useForm({
    resolver: yupResolver(websiteValidationSchema),
    mode: 'onBlur',
  });

  const onCreateNew = () => {
    setCreateNewWebsite((prev) => !prev);
  };

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = methods;

  const handleNewWebsiteCreated = async (website: {
    value: string;
    label: string;
  }) => {
    setCreatedNewWebsite(website);
    setCreateNewWebsite(false);
    setValue('webSite', website);
    methods.clearErrors('webSite');
    await refetch();
  };

  const queryClient = useQueryClient();

  const selectedWebsite = watch('webSite') || null;

  const websiteError = errors.webSite as {
    message?: string;
    value?: { message?: string };
  };

  const { mutateAsync: updateWebsite } = useSetWebsite();

  const onSubmit = async (formData: { webSite: { value: string } }) => {
    const reqData = {
      facilityId,
      websiteId: formData.webSite.value,
    } as {
      facilityId: string;
      websiteId: string;
    };

    try {
      await updateWebsite(reqData);
      onClose();
      toast.success('Website url updated successfully!');
      await queryClient.invalidateQueries([
        'webSite',
      ] as InvalidateQueryFilters);
    } catch {
      toast.error('Something went wrong!');
    }
  };

  return (
    <div className="flex gap-4">
      <div className="mt-6 h-full max-h-[calc(100vh-95px)] w-full max-w-[525px] px-6">
        <div className="border-b-200 mb-4 flex items-center justify-between border-b p-0 pb-3">
          <Text
            value="Set Website"
            style={TextStyle.BodySmSemiBold}
            className="text-gray-900"
          />
          <Button variant="ghost" className="p-0" onClick={onClose}>
            <XMarkIcon aria-hidden="true" className="size-6 text-gray-900" />
          </Button>
        </div>
        {isFetching ? (
          <div className="flex h-[80vh] w-[477px] items-center justify-center">
            <Spinner />
          </div>
        ) : (
          <FormProvider {...methods}>
            {!isEdit && <FormPersist formKey="websiteUrl" />}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex h-full w-[477px] flex-col justify-between"
            >
              <div className="flex h-[calc(100vh-205px)] flex-col gap-4 overflow-y-auto">
                <SelectField
                  field={register('webSite')}
                  label="Website(s)"
                  placeholder="Select Website"
                  options={options ? options : []}
                  createdNewDimension={createdNewWebsite}
                  isLoading={isFetching}
                  createNewField="Create New Website"
                  error={
                    !createNewWebsite
                      ? websiteError?.message || websiteError?.value?.message
                      : ''
                  }
                  onCreateNew={onCreateNew}
                  isRequired
                  closeMenuOnSelect
                />
              </div>
              <div className="flex justify-end">
                <Button
                  type="submit"
                  className="flex h-12 w-[106px] items-center justify-center"
                  disabled={!selectedWebsite || createNewWebsite}
                >
                  <Text
                    style={TextStyle.BodySmBold}
                    value={facilityId ? 'Update' : 'Create'}
                  />
                </Button>
              </div>
            </form>
          </FormProvider>
        )}
      </div>
      {createNewWebsite ? (
        <div className="mr-6 mt-6 h-[calc(100vh-95px)] w-[477px] overflow-auto rounded-2xl border border-gray-50 bg-gray-50 p-5 shadow-lg">
          <div className="border-b-200 mb-4 flex items-center justify-between border-b pb-3">
            <Text
              value="Create New Website"
              style={TextStyle.BodySmSemiBold}
              className="text-gray-900"
            />
            <Button
              variant="ghost"
              className="p-0"
              onClick={() => setCreateNewWebsite(false)}
            >
              <XMarkIcon aria-hidden="true" className="size-6" />
            </Button>
          </div>
          <WebSitesForm
            handleNewWebsiteCreated={handleNewWebsiteCreated}
            closeWebsiteForm={() => setCreateNewWebsite(false)}
          />
        </div>
      ) : null}
    </div>
  );
};
export default SiteForm;
