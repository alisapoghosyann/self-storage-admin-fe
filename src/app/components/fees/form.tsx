import { useSearchParams } from 'next/navigation';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import Spinner from '@/app/reusable/spinner';
import { toast } from 'react-toastify';
import SelectFacility from '@/app/reusable/facility-select';
import { validationSchema } from './validation';
import { twMerge } from 'tailwind-merge';
import FormPersist from '@/app/reusable/form-persist';
import SuffixFt from '@/app/elements/suffix-ft';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';
import SelectWrapper from '@/app/elements/select/select';
import TextArea from '@/app/elements/textarea';
import { useFeeCreate } from '@/api/fees/create';
import { useGetFee } from '@/api/fees/get';
import { useUpdateFee } from '@/api/fees/update';
import { FeeData } from '@/types/data-types/fees';
import getCurrency from '@/helpers/getCurrency';

type FormValues = {
  name: string;
  facilityIds: { value: number; label: string }[];
  description?: string;
  category: { label: string; value: string };
  amount: string | number;
};

const categoryOptions = [
  { label: 'Reservation', value: 'reservation' },
  { label: 'Monthly', value: 'monthly' },
  { label: 'Delinquency', value: 'delinquency' },
  { label: 'Move Out Fees', value: 'moveOutFees' },
];

const FeesForm = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  if (!isEdit) {
    const localFees = localStorage.getItem('feesForm');

    return (
      <FeesFormChild
        onClose={onClose}
        isEdit={isEdit}
        {...(localFees && { defaultValues: JSON.parse(localFees) })}
      />
    );
  }

  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const { isFetching, data } = useGetFee({
    id: id || '',
  });

  if (isFetching) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!data) return null;

  const categoryOption = categoryOptions.find(
    (option) => option.value === data.category,
  );

  return (
    <FeesFormChild
      onClose={onClose}
      isEdit={isEdit}
      defaultValues={{
        ...data,
        category: {
          label: categoryOption?.label || '',
          value: categoryOption?.value || '',
        },
        facilityIds: data.feesFacilities?.map((facility) => ({
          label: facility.facility.name,
          value: facility.facility.id,
        })),
        amount: data.amount,
      }}
    />
  );
};

const FeesFormChild = ({
  onClose,
  isEdit,
  defaultValues,
}: {
  onClose: () => void;
  isEdit?: boolean;
  defaultValues?: Omit<FeeData, 'category'> & {
    category: { label: string; value: string };
    facilityIds: { value: number; label: string }[];
    amount: string;
  };
}) => {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const currencyValue = getCurrency();

  const methods = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur',
    ...(defaultValues && { defaultValues }),
  });

  const { mutateAsync: updateFee, isPending: isUpdating } = useUpdateFee();
  const { mutateAsync: createFee, isPending: isCreating } = useFeeCreate();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = methods;

  const onSubmit = async (
    formData: FormValues & { amount: number | string },
  ) => {
    const { facilityIds, name, description, category, amount } = formData;
    const selectedFacilityIds = facilityIds?.map(
      (facility) => Number(facility?.value) || 0,
    );
    const updatedFormData = {
      name,
      description,
      category: category.value,
      amount: String(amount),
      facilityIds: selectedFacilityIds,
    };

    try {
      if (id) {
        await updateFee({
          id,
          data: updatedFormData,
        });
      } else {
        await createFee({
          data: updatedFormData,
          facility: selectedFacilityIds || [],
        });
      }

      reset();
      localStorage.removeItem('feesForm');
      toast.success(
        id ? 'Fee updated successfully!' : 'Fee created successfully!',
      );
      onClose();
      await queryClient.invalidateQueries(['fees'] as InvalidateQueryFilters);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage as string);
    }
  };

  return (
    <FormProvider {...methods}>
      {!isEdit && <FormPersist formKey="feesForm" />}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="overflow-position flex h-full flex-col justify-between gap-4 overflow-y-auto"
      >
        <div className={twMerge('flex h-[calc(100vh-226px)] flex-col gap-4')}>
          <SelectFacility page="Fee" isEdit={isEdit} />
          <TextField
            {...register('name')}
            isRequired
            id="name"
            label="Name"
            maxLength={50}
            placeholder="Fee Name"
            error={errors.name?.message as string}
          />
          <TextArea
            {...register('description')}
            id="discription"
            label="Description"
            placeholder="Description"
            maxLength={150}
            error={errors.description?.message as string}
          />
          <Controller
            name="category"
            control={methods.control}
            render={({ field }) => {
              return (
                <SelectWrapper
                  {...field}
                  options={categoryOptions}
                  id="category"
                  label="Category"
                  placeholder="Select Category"
                  isRequired
                  error={errors.category?.label?.message as string}
                  className="rounded-xl bg-white"
                  controlClassname="py-0 !min-h-[56.18px] bg-white"
                />
              );
            }}
          />

          <TextField
            {...register('amount')}
            isRequired
            id="amount"
            label="Amount"
            placeholder="Fee Amount"
            suffixIcon={<SuffixFt text={currencyValue} />}
            error={errors.amount?.message as string}
            withController
            onChange={(e, field) => {
              const value = formatNotWholeNumbers(e.target.value, 10000);
              return !value ? (value === '' ? value : field?.value) : value;
            }}
          />
        </div>
        <div className="flex justify-end">
          <Button
            type="submit"
            className="flex w-[109px] items-center justify-center px-7 py-[13px]"
            variant={
              isUpdating || isCreating
                ? 'loading'
                : !isValid
                  ? 'disabled'
                  : 'primary'
            }
            disabled={isUpdating || isCreating || !isValid}
          >
            {id ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default FeesForm;
