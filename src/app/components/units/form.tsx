import { useSearchParams } from 'next/navigation';
import {
  ControllerRenderProps,
  FieldValues,
  FormProvider,
  useForm,
} from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import { usePricingGroupsLazy } from '@/api/pricing-group/lazy';
import { useFiltersLazy } from '@/api/filters/lazy';
import { useCreateUnits } from '@/api/units/create';
import { useUpdateUnit } from '@/api/units/update';
import { toast } from 'react-toastify';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { UnitFormValues } from '@/types/data-types/units';
import { useDimensionsLazy } from '@/api/dimensions/lazy';
import { useGetUnit } from '@/api/units/get';
import Spinner from '@/app/reusable/spinner';
import SelectField from './select-field';
import RentableTab from './rentable-tab';
import FilterField from './filter-field';
import { validationSchema } from './validation';
import { transformUnitDataToFormValues } from '@/helpers/transform-data-units';
import DimensionsForm from '../dimensions/form';
import { ChangeEvent, useState } from 'react';
import { Text, TextStyle } from '@/app/elements/typography/text';
import XMarkIcon from '@/assets/icons/close.svg';
import FormPersist from '@/app/reusable/form-persist';
import SelectFacility from '@/app/reusable/facility-select';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';

const UnitForm = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { data: unitData, isFetching } = useGetUnit({ id: id || '' });

  const [showDimensionForm, setShowDimensionForm] = useState(false);
  const [createdNewDimension, setCreatedNewDimension] = useState<{
    value: string;
    label: string;
  } | null>(null);

  const formValues = transformUnitDataToFormValues(unitData);
  const localStorageData = JSON.parse(localStorage.getItem('unitForm') || '{}');

  const methods = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur',
    defaultValues: localStorageData,
    values: { ...formValues },
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
    reset,
    setValue,
    clearErrors,
  } = methods;

  const queryClient = useQueryClient();

  const facility = watch('facilityIds');
  const selectedFacility = facility?.value;

  const { data: filtersGroup, isFetching: isLoadingFilters } = useFiltersLazy({
    pageSize: 10,
    facility: selectedFacility ?? '',
    enabled: !!selectedFacility,
  });

  const {
    data: pricingGroup,
    isLoading: isLoadingPricing,
    error: pricingError,
    fetchNextPage,
  } = usePricingGroupsLazy({
    pageSize: 10,
    facility: selectedFacility ?? '',
    enabled: !!selectedFacility,
  });

  const {
    data: dimentions,
    isFetching: isLoadingDimentions,
    error: dimentionsError,
    fetchNextPage: fetchNextDimentions,
    refetch,
  } = useDimensionsLazy({
    pageSize: 10,
    facility: selectedFacility ?? '',
    enabled: !!selectedFacility,
  });

  const filtersDataOptions = filtersGroup?.pages.flatMap((page) => page.data);
  const dimentionsDataOptions = dimentions?.pages.flatMap((page) => page.data);
  const dimentionsOptions = dimentionsDataOptions?.map((d) => ({
    value: d.id,
    label: `${d.x}x${d.y}x${d.z}`,
  }));
  const pricingDataOptions = pricingGroup?.pages.flatMap((page) => page.data);
  const pricingOptions = pricingDataOptions?.map((p) => ({
    value: p.id,
    label: p.name,
  }));

  const { mutateAsync: updateUnit, isPending: isUpdating } = useUpdateUnit();
  const { mutateAsync: createUnit, isPending: isCreating } = useCreateUnits();

  const onSubmit = async (formData: UnitFormValues) => {
    const {
      facilityIds,
      filters,
      height,
      width,
      unitDimensionsId,
      rentable,
      name,
      pricingGroupId,
    } = formData;

    const updatedFilters = Object.entries(filters || {}).map(
      ([filterId, selected]) => ({
        filterId: Number(filterId),
        selectedOptions: Array.isArray(selected)
          ? selected.map((opt) => opt.value)
          : selected
            ? [(selected as { value: string }).value]
            : [],
      }),
    );

    const updatedFormData = {
      height,
      width,
      rentable,
      name,
      facilityId: Number(facilityIds?.value),
      pricingGroupId: Number(pricingGroupId.value),
      unitDimensionsId: Number(unitDimensionsId.value),
      rentableReason: formData.rentable
        ? 'Unit is rentable'
        : 'Unit is not rentable',
      filters: updatedFilters,
    };

    try {
      if (id) {
        await updateUnit({ id, data: updatedFormData });
      } else {
        await createUnit({
          data: updatedFormData,
          facility: [facilityIds.value],
        });
      }
      reset();
      localStorage.removeItem('unitForm');
      toast.success(
        id ? 'Unit updated successfully!' : 'Unit created successfully!',
      );
      onClose();
      await queryClient.invalidateQueries(['units'] as InvalidateQueryFilters);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage);
    }
  };

  const onCreateNew = () => setShowDimensionForm((prev) => !prev);
  const onCloseDimension = () => {
    refetch();
    setShowDimensionForm(false);
  };

  const handleNewDimensionCreated = (dimension: {
    value: string;
    label: string;
  }) => {
    setCreatedNewDimension(dimension);
    setShowDimensionForm(false);
    setValue('unitDimensionsId', dimension);
    clearErrors('unitDimensionsId');
  };

  const handleSizeChange = (
    e: ChangeEvent<HTMLInputElement>,
    field?: ControllerRenderProps<FieldValues, string>,
    max?: number,
  ) => {
    const value = formatNotWholeNumbers(e.target.value, max);
    return !value ? (value === '' ? value : field?.value) : value;
  };

  const dimensionError = errors.unitDimensionsId as {
    message?: string;
    value?: { message?: string };
  };

  const pricingGroupError = errors.pricingGroupId as {
    message?: string;
    value?: { message?: string };
  };

  if (isFetching) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="overflow-position flex h-full w-auto gap-2">
      <div className="h-full w-full max-w-[477px]">
        <div className="border-b-200 mb-4 flex items-center justify-between border-b pb-3">
          <Text
            value={isEdit ? 'Edit Unit' : 'Create Unit'}
            style={TextStyle.BodySmSemiBold}
            className="text-gray-900"
          />
          <Button variant="ghost" className="p-0" onClick={onClose}>
            <XMarkIcon aria-hidden="true" className="size-6 text-gray-900" />
          </Button>
        </div>
        <FormProvider {...methods}>
          {!isEdit && <FormPersist formKey="unitForm" />}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex h-full max-h-[calc(100vh-123px)] flex-col justify-between"
          >
            <div className="overflow-position flex h-full max-h-[calc(100vh-227px)] flex-col gap-4 overflow-y-auto">
              <TextField
                {...register('name')}
                placeholder="Unit Name"
                id="name"
                label="Unit Name"
                isRequired
                maxLength={100}
                error={errors.name?.message as string}
              />
              <SelectFacility page="Unit" isMulti={false} isEdit={isEdit} />
              <SelectField
                field={register('unitDimensionsId')}
                label="Dimension"
                placeholder="Unit Dimension"
                options={dimentionsOptions}
                createdNewDimension={createdNewDimension}
                isLoading={isLoadingDimentions}
                loadMore={fetchNextDimentions}
                createNewField="Create New Dimensions"
                error={
                  dimensionError?.message ||
                  dimensionError?.value?.message ||
                  dimentionsError?.message
                }
                onCreateNew={onCreateNew}
                isRequired
                isDisabled={!selectedFacility}
              />
              <SelectField
                field={register('pricingGroupId')}
                label="Pricing Group"
                placeholder="Pricing Group"
                options={pricingOptions}
                isLoading={isLoadingPricing}
                loadMore={fetchNextPage}
                error={
                  pricingGroupError?.message ||
                  pricingGroupError?.value?.message ||
                  pricingError?.message
                }
                isRequired
                isDisabled={!selectedFacility}
              />
              {!!selectedFacility &&
                (isLoadingFilters ? (
                  <div className="flex justify-center">
                    <Spinner />
                  </div>
                ) : (
                  filtersDataOptions?.map((filterGroup) => (
                    <FilterField
                      key={filterGroup.id}
                      filterGroup={filterGroup}
                    />
                  ))
                ))}
              <RentableTab />
              <div className="flex items-start gap-4">
                <TextField
                  {...register('width')}
                  placeholder="Door Width (ft)"
                  id="width"
                  label="Door Width (ft)"
                  isRequired
                  error={errors.width?.message as string}
                  className="w-1/2"
                  withController
                  onChange={(e, field) => handleSizeChange(e, field, 999)}
                />
                <TextField
                  {...register('height')}
                  placeholder="Door Height (ft)"
                  id="height"
                  label="Door Height (ft)"
                  isRequired
                  error={errors.height?.message as string}
                  className="w-1/2"
                  withController
                  onChange={(e, field) => handleSizeChange(e, field, 999)}
                />
              </div>
            </div>
            <div className="flex justify-end pb-6">
              <Button
                type="submit"
                className="flex w-[109px] items-center justify-center py-4"
                variant={
                  isUpdating || isCreating
                    ? 'loading'
                    : !isValid || !!Object.keys(errors).length
                      ? 'disabled'
                      : 'primary'
                }
              >
                {id ? 'Update' : 'Create'}
              </Button>
            </div>
          </form>
        </FormProvider>
      </div>
      {showDimensionForm && (
        <div className="ml-4 h-full w-[477px] overflow-auto rounded-2xl border border-gray-50 bg-gray-50 p-6 shadow-lg">
          <div className="border-b-200 mb-4 flex items-center justify-between border-b pb-3">
            <Text
              value="Create Dimension"
              style={TextStyle.BodySmSemiBold}
              className="text-gray-900"
            />
            <Button variant="ghost" className="p-0" onClick={onCloseDimension}>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </Button>
          </div>
          <DimensionsForm
            onClose={onCloseDimension}
            height="h-[calc(100vh-268px)]"
            onDimensionCreated={handleNewDimensionCreated}
            isEdit={isEdit}
            isUnitEdit={true}
            facility={facility}
          />
        </div>
      )}
    </div>
  );
};

export default UnitForm;
