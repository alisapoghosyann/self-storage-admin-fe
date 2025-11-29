import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import FormPersist from '@/app/reusable/form-persist';
import { useSearchParams } from 'next/navigation';
import SelectFacility from '@/app/reusable/facility-select';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Button from '@/app/elements/button/button';
import XMarkIcon from '@/assets/icons/close.svg';
import validationSchema from './validation';
import { addParams } from '@/helpers/add-id-params';
import TenantInformation from '../reservations/tenant-information';
import { handleNext } from '../reservations/form-step-submits/next-tenant';
import { toast } from 'react-toastify';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { Values } from '@/types/data-types/reservations';
import { DEFAULT_PHONENUMBER } from '@/constants/data/tenant';
import { useGetTenants } from '@/api/tenant/get';
import Spinner from '@/app/reusable/spinner';
import { useChangeTenant } from '@/api/tenant/update';
import { useCreateTenant } from '@/api/tenant/create';
import ReservationForm from '../reservations/form';
import { useState } from 'react';

export interface IProduct {
  id: number;
  price: number;
  name: string;
}

const TenantsForm = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  const tenantsForm = JSON.parse(localStorage.getItem('tenantsForm') || '{}');
  const searchParams = useSearchParams();
  const id = isEdit ? searchParams.get('id') : null;
  const { data: tenantData, isLoading: isTenantLoading } = useGetTenants({
    id: id ?? '',
  });
  const [showReservationForm, setShowReservationForm] = useState(false);
  const methods = useForm({
    mode: 'onBlur',
    resolver: yupResolver(validationSchema),
    defaultValues: {
      ...tenantsForm,
      phoneNumbers: DEFAULT_PHONENUMBER,
      facilityAddress: [{}],
    },
    values: tenantData,
  });

  const { mutateAsync: changeTenant, isPending: isUpdating } = useChangeTenant({
    isFromTenant: true,
  });
  const { mutateAsync: createTenant, isPending: isCreating } = useCreateTenant({
    isFromTenant: true,
  });
  const {
    handleSubmit,
    watch,
    getValues,
    reset,
    formState: { isValid },
  } = methods;
  const facilityIds = watch('facilityIds');
  const facilityName = searchParams.get('facilityId');
  const isValidFacility = facilityName && facilityIds;
  const values: Values = getValues();
  const queryClient = useQueryClient();

  const onSubmit = async () => {
    try {
      if (isEdit) {
        await handleNext({
          createTenant: changeTenant,
          isForNextStep: true,
          values,
        });
      } else {
        await handleNext({ createTenant, isForNextStep: true, values });
      }

      reset();
      localStorage.removeItem('tenantsForm');
      toast.success(
        id ? 'Tenant updated successfully!' : 'Tenant created successfully!',
      );
      onClose();
      await queryClient.invalidateQueries([
        'tenants',
      ] as InvalidateQueryFilters);
    } catch (error) {
      console.error(error);
    }
  };
  if (isTenantLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return showReservationForm ? (
    <ReservationForm onClose={onClose} />
  ) : (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex h-full min-w-[477px] flex-col justify-between gap-2"
      >
        {!isValidFacility ? (
          <div className="flex w-[477px] flex-col gap-4">
            <div className="border-b-200 flex items-center justify-between border-b pb-3 text-gray-900">
              <Text value="Choose Facility" style={TextStyle.BodySmSemiBold} />
              <Button variant="ghost" className="p-0" onClick={onClose}>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </Button>
            </div>
            <div className="flex h-full min-h-[calc(100vh-148px)] w-[477px] flex-col justify-between">
              <SelectFacility
                page="Tenants"
                isMulti={false}
                labelText="Select the facility for your tenants"
                placeholder="Facility Name"
                isEdit={isEdit}
              />
              <Button
                type="button"
                className="h-[48px] w-[92px] self-end px-7 py-2"
                disabled={!facilityIds?.value}
                onClick={() => {
                  const facilityId = facilityIds.value;
                  if (facilityId) {
                    addParams(facilityId, searchParams, 'facilityId');
                  }
                }}
              >
                Next
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex h-full max-h-[calc(100vh-98px)] w-[477px] flex-col justify-between gap-3">
            <div className="flex flex-col gap-3">
              <div className="border-b-200 flex items-center justify-between border-b pb-3">
                <Text
                  style={TextStyle.BodySmSemiBold}
                  value={isEdit ? 'Edit Tenant' : 'Create Tenant'}
                  className="text-gray-900"
                />
                <Button
                  variant="ghost"
                  className="p-0"
                  onClick={onClose}
                  type="button"
                >
                  <XMarkIcon
                    aria-hidden="true"
                    className="size-6 text-gray-900"
                  />
                </Button>
              </div>
              <div className="max-h-[calc(100vh-220px)] overflow-auto">
                <TenantInformation isFromTenantEdit={isEdit} />
              </div>
            </div>
            <div className="flex items-center justify-end gap-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowReservationForm(true)}
                className="h-[54px] border border-primary-600 bg-white px-8 py-3 text-sm/[22.4px] font-medium text-primary-600"
              >
                Set up for Reservation
              </Button>
              <Button
                type="submit"
                className="flex w-[109px] items-center justify-center py-4"
                variant={
                  isUpdating || isCreating
                    ? 'loading'
                    : !isValid
                      ? 'disabled'
                      : 'primary'
                }
                disabled={
                  isUpdating ||
                  isCreating ||
                  !isValid ||
                  JSON.stringify(values) === JSON.stringify(tenantData)
                }
              >
                {isEdit ? 'Update' : 'Create'}
              </Button>
            </div>
            {!isEdit ? (
              <FormPersist formKey="tenantsForm" exclude={['isContinue']} />
            ) : null}
            <FormPersist formKey="reservationForm" exclude={['isContinue']} />
          </div>
        )}
      </form>
    </FormProvider>
  );
};

export default TenantsForm;
