import { useSearchParams } from 'next/navigation';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import Spinner from '@/app/reusable/spinner';
import { toast } from 'react-toastify';
import FormPersist from '@/app/reusable/form-persist';
import { validationSchema } from './validation';
import { useCreateFilters, useGetFilter, useUpdateFilter } from '@/api/filters';
import { ICreateFilter, IFilterForm } from '@/types/data-types/filters';
import SelectFacility from '@/app/reusable/facility-select';
import TabComponent from './tab-component';
import OptionComponent from './option';

const FilterForm = ({
  onClose,
  isCreate,
  isEdit,
}: {
  onClose: () => void;
  isCreate?: boolean;
  isEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const queryClient = useQueryClient();

  const { data: filterData, isFetching } = useGetFilter({
    id: id || '',
  });

  const { mutateAsync: updateFilter, isPending: isUpdating } =
    useUpdateFilter();
  const { mutateAsync: createFilter, isPending: isCreating } =
    useCreateFilters();

  const methods = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur',
    defaultValues: JSON.parse(localStorage.getItem('filterForm') || '{}'),
    values: {
      name: filterData?.name || '',
      isRequired: filterData?.isRequired || false,
      allowMultipleChoice: filterData?.allowMultipleChoice || false,
      options: filterData?.filterOptions?.map(
        (optionData) => optionData?.name,
      ) || [''],
      facilityIds: filterData?.facilityFilters?.map((elem) => ({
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
  } = methods;

  const onSubmit = async (formData: IFilterForm) => {
    const { name, isRequired, allowMultipleChoice, facilityIds, options } =
      formData;

    const updatedFormData = {
      options,
      allowMultipleChoice,
      isRequired,
      name,
      facilityIds: facilityIds?.map((facilityData) => facilityData.value),
    };

    try {
      if (id) {
        await updateFilter({ id, data: updatedFormData });
      } else {
        await createFilter({ data: updatedFormData as ICreateFilter });
      }

      reset();
      localStorage.removeItem('filterForm');
      toast.success(
        id ? 'Filter updated successfully!' : 'Filter created successfully!',
      );
      onClose();
      await queryClient.invalidateQueries(['filter'] as InvalidateQueryFilters);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';

      toast.error(errorMessage as string);
    }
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
        {isCreate && <FormPersist formKey="filterForm" />}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full flex-col justify-between gap-4"
        >
          <div className="overflow-position flex h-[calc(100vh-240px)] flex-col gap-4 overflow-y-auto">
            <SelectFacility page="Filters" isEdit={isEdit} />
            <TextField
              {...register('name')}
              placeholder="Filter Name"
              id="name"
              label="Filter Name"
              isRequired
              maxLength={50}
              error={errors.name?.message as string}
            />
            <TabComponent
              fields={[
                {
                  name: 'Yes',
                  value: true,
                },
                {
                  name: 'No',
                  value: false,
                },
              ]}
              labelName="Is Required"
              controllerName="isRequired"
              isRequired
            />
            <TabComponent
              fields={[
                {
                  name: 'Single Choice',
                  value: false,
                },
                {
                  name: 'Multiple Choice',
                  value: true,
                },
              ]}
              labelName="Filter Type"
              controllerName="allowMultipleChoice"
              isRequired
            />
            <OptionComponent />
          </div>
          <div className="flex justify-end">
            <Button
              type="submit"
              className="flex w-[109px] items-center justify-center py-4"
              variant={isUpdating || isCreating ? 'loading' : 'primary'}
              disabled={!isValid}
            >
              {id ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default FilterForm;
