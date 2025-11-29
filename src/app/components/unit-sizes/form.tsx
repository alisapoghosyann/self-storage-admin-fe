import { useSearchParams } from 'next/navigation';
import {
  ControllerRenderProps,
  FieldValues,
  FormProvider,
  useForm,
} from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import Spinner from '@/app/reusable/spinner';
import { toast } from 'react-toastify';
import { useCreateUnitSizes } from '@/api/unit-sizes/create';
import { useUpdateUnitSize } from '@/api/unit-sizes/update';
import { UnitSizeValue } from '@/types/data-types/unit-sizes';
import { ChangeEvent } from 'react';
import SelectFacility from '@/app/reusable/facility-select';
import { useGetUnitSizes } from '@/api/unit-sizes/get';
import FormPersist from '@/app/reusable/form-persist';
import { validationSchema } from './validation';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';

const UnitSizesForm = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const queryClient = useQueryClient();
  const { data: unitSizeData, isFetching } = useGetUnitSizes({
    id: id || '',
  });
  const { mutateAsync: updateUnitSize, isPending: isUpdating } =
    useUpdateUnitSize();
  const { mutateAsync: createUnitSize, isPending: isCreating } =
    useCreateUnitSizes();

  const methods = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur',
    defaultValues: JSON.parse(localStorage.getItem('unitSizeForm') || '{}'),
    values: {
      name: unitSizeData?.name || '',
      min_size_sqft: unitSizeData?.min_size_sqft,
      max_size_sqft: unitSizeData?.max_size_sqft,
      facilityIds: unitSizeData?.facilityUnitSize?.map((elem) => ({
        label: elem?.facility?.name,
        value: elem?.facility?.id,
      })),
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    clearErrors,
  } = methods;

  const onSubmit = async (formData: UnitSizeValue) => {
    const {
      max_size_sqft,
      min_size_sqft,
      name,
      facilityUnitSize,
      facilityIds,
    } = formData;
    const selectedFacilityIds = facilityIds?.map(
      (facility) => +facility?.value || 0,
    );
    const updatedFormData = {
      max_size_sqft,
      min_size_sqft,
      name,
      facilityUnitSize,
      facilityIds: selectedFacilityIds,
    };

    try {
      if (id) {
        await updateUnitSize({ id, data: updatedFormData });
      } else {
        await createUnitSize({
          data: updatedFormData,
          facility: selectedFacilityIds || [],
        });
      }
      reset();
      localStorage.removeItem('unitSizeForm');
      toast.success(
        id
          ? 'Unit size updated successfully!'
          : 'Unit size created successfully!',
      );
      onClose();
      await queryClient.invalidateQueries([
        'unitSizes',
      ] as InvalidateQueryFilters);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';

      toast.error(errorMessage as string);
    }
  };

  const handleSizeChange = (
    e: ChangeEvent<HTMLInputElement>,
    field?: ControllerRenderProps<FieldValues, string>,
  ) => {
    clearErrors('min_size_sqft');
    clearErrors('max_size_sqft');
    const value = formatNotWholeNumbers(e.target.value);
    return !value ? (value === '' ? value : field?.value) : value;
  };

  if (isFetching) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="h-full">
      <FormProvider {...methods}>
        {!isEdit && <FormPersist formKey="unitSizeForm" />}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full flex-col justify-between gap-4"
        >
          <div className="flex h-[calc(100vh-240px)] flex-col gap-4 overflow-y-auto">
            <SelectFacility page="Unit Size" isEdit={isEdit} />
            <TextField
              {...register('name')}
              placeholder="Size Name"
              id="name"
              label="Size Name"
              isRequired
              maxLength={50}
              error={errors.name?.message as string}
            />
            <TextField
              {...register('min_size_sqft')}
              placeholder="Min Sqft"
              id="min_size_sqft"
              label="Min Sqft"
              isRequired
              error={errors.min_size_sqft?.message as string}
              withController
              onChange={handleSizeChange}
            />
            <TextField
              {...register('max_size_sqft')}
              placeholder="Max Sqft"
              id="max_size_sqft"
              label="Max Sqft"
              isRequired
              error={errors.max_size_sqft?.message as string}
              withController
              onChange={handleSizeChange}
            />
          </div>
          <div className="flex justify-end">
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
              disabled={isUpdating || isCreating || !isValid}
            >
              {id ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default UnitSizesForm;
