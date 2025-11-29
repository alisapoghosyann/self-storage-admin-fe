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
import { ChangeEvent } from 'react';
import SelectFacility from '@/app/reusable/facility-select';
import { useGetDimensions } from '@/api/dimensions/get';
import { useUpdateDimension } from '@/api/dimensions/update';
import { useCreateDimensions } from '@/api/dimensions/create';
import { FacilityIds } from '@/types/data-types/pricing-groups';
import { validationSchema } from './validation';
import { twMerge } from 'tailwind-merge';
import FormPersist from '@/app/reusable/form-persist';
import SuffixFt from '@/app/elements/suffix-ft';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';
import Note from '@/app/reusable/note';

type FormValues = {
  length: number;
  width: number;
  height?: number | null;
  facilityIds?: FacilityIds[];
};

const DimensionsForm = ({
  onClose,
  height,
  isEdit,
  onDimensionCreated,
  isUnitEdit,
  facility,
}: {
  onClose: () => void;
  height?: string;
  isEdit?: boolean;
  onDimensionCreated?: (dimensions: { value: string; label: string }) => void;
  facility?: { id: number; label: string };
  isUnitEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const id = !isUnitEdit ? searchParams.get('id') : null;
  const queryClient = useQueryClient();
  const { data: dimensionData, isFetching } = useGetDimensions({
    id: id || '',
  });
  const { mutateAsync: updateDimension, isPending: isUpdating } =
    useUpdateDimension();
  const { mutateAsync: createDimension, isPending: isCreating } =
    useCreateDimensions();

  const methods = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur',
    defaultValues: JSON.parse(localStorage.getItem('dimensionForm') || '{}'),
    values: facility ? { facilityIds: [facility] } : dimensionData,
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = methods;

  const onSubmit = async (formData: FormValues) => {
    const { facilityIds, length, width, height } = formData;
    const selectesFacilityIds = facilityIds?.map(
      (facility) => Number(facility?.value) || 0,
    );
    const updatedFormData = {
      x: length,
      y: width,
      z: height,
      facilityIds: selectesFacilityIds,
    };

    try {
      const response = id
        ? await updateDimension({ id, data: updatedFormData })
        : await createDimension({
            data: updatedFormData,
            facility: selectesFacilityIds || [],
          });
      if (!id && response?.id) {
        onDimensionCreated?.({
          value: response.id,
          label: `${length}x${width}x${height}`,
        });
      }
      reset();
      localStorage.removeItem('dimensionForm');
      toast.success(
        id
          ? 'Dimension updated successfully!'
          : 'Dimension created successfully!',
      );
      onClose();
      await queryClient.invalidateQueries([
        'dimensions',
      ] as InvalidateQueryFilters);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage as string);
    }
  };

  const handleSizeChange = (
    e: ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<FieldValues, string> | undefined,
  ) => {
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
    <div>
      <FormProvider {...methods}>
        {!isEdit && <FormPersist formKey="dimensionForm" />}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full flex-col justify-between gap-4"
        >
          <div
            className={twMerge(
              'flex flex-col gap-4',
              height ?? 'h-[calc(100vh-226px)]',
            )}
          >
            {facility ? (
              <Note page="Dimension" name={facility.label} short />
            ) : (
              <SelectFacility page="Dimension" isEdit={isEdit} />
            )}
            <TextField
              {...register('length')}
              isRequired
              id="length"
              label="Length (X)"
              placeholder="Enter length..."
              suffixIcon={<SuffixFt text="ft" />}
              withController
              error={errors.length?.message as string}
              onChange={handleSizeChange}
            />
            <TextField
              {...register('width')}
              id="width"
              isRequired
              label="Width (Y)"
              placeholder="Enter width..."
              suffixIcon={<SuffixFt text="ft" />}
              withController
              error={errors.width?.message as string}
              onChange={handleSizeChange}
            />
            <TextField
              {...register('height')}
              isRequired
              id="height"
              label="Height (Z)"
              placeholder="Enter height..."
              suffixIcon={<SuffixFt text="ft" />}
              error={errors.height?.message as string}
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

export default DimensionsForm;
