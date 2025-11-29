import {
  useForm,
  FormProvider,
  FieldErrors,
  useFieldArray,
} from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { validationSchema } from './validation';
import MultiStepForm from '@/app/reusable/multi-step-form';
import GeneralInformation from './general-information';
import Content from './content';
import FormPersist from '@/app/reusable/form-persist';
import { FormValuesInsurance, Tier } from '@/types/data-types/insurance';
import { useGetInsurance } from '@/api/insurance/get';
import { useUpdateInsurance } from '@/api/insurance/update';
import { useCreateInsurance } from '@/api/insurance/create';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';

const InsuranceForm = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { data: insuranceData, isFetching } = useGetInsurance({ id: id || '' });

  const { mutateAsync: updateInsurance, isPending: isUpdating } =
    useUpdateInsurance();
  const { mutateAsync: createInsurance, isPending: isCreating } =
    useCreateInsurance();
  const methods = useForm({
    defaultValues: {
      ...JSON.parse(localStorage.getItem('insuranceForm') || '{}'),
      tiers: JSON.parse(localStorage.getItem('insuranceForm') || '{}')
        .tiers ?? [{ coverageAmount: '', premiumAmount: '' }],
      currentStep: null,
    },
    values: insuranceData,
    mode: 'onBlur',
    resolver: yupResolver(validationSchema),
  });
  const queryClient = useQueryClient();

  const {
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = methods;
  const {
    fields: tiers,
    append,
    remove,
    update,
  } = useFieldArray({
    name: 'tiers',
    control: methods.control,
  }) as {
    fields: Tier[];
    append: (item: Tier) => void;
    remove: (index: number) => void;
    update: (index: number, item: Tier) => void;
  };

  const handleAddTier = () => {
    append({ coverageAmount: '', premiumAmount: '' });
  };

  const handleRemoveTier = (index: number) => {
    remove(index);
  };

  const isGeneralInfoValid =
    !!watch('facilityIds') &&
    !!watch('name') &&
    !errors?.facilityIds &&
    !errors?.name;

  const areTiersValid = tiers?.every((_, index) => {
    const coverageAmountError = (
      errors?.tiers as FieldErrors<FormValuesInsurance>['tiers']
    )?.[index]?.coverageAmount;
    const premiumAmountError = (
      errors?.tiers as FieldErrors<FormValuesInsurance>['tiers']
    )?.[index]?.premiumAmount;
    const coverageAmount = tiers[index].coverageAmount;
    const premiumAmount = tiers[index].premiumAmount;

    return (
      coverageAmount &&
      premiumAmount &&
      !coverageAmountError &&
      !premiumAmountError
    );
  });

  const formData = [
    {
      title: 'General Information',
      formComponent: <GeneralInformation isEdit={isEdit} />,
      info: [
        {
          title: 'Facilities',
          value: Array.isArray(watch('facilityIds'))
            ? watch('facilityIds')
                ?.map((elem: { label: string }) => elem?.label)
                .join(', ')
            : watch('facilityIds')?.label,
        },
        {
          title: 'Insurance Company Name',
          value: watch('name'),
        },
      ],
      isFormValid: isGeneralInfoValid,
      error: !!errors?.facilityIds || !!errors?.name,
    },
    {
      title: 'Tiers',
      hasAdd: true,
      isFormValid: areTiersValid,
      error: !!(errors?.tiers as FieldErrors<FormValuesInsurance>['tiers'])
        ?.length,
      nestedContent: (tiers as Tier[])?.map((elem, index) => {
        const coverageAmount = elem?.coverageAmount;
        const premiumAmount = elem?.premiumAmount;

        const tierError =
          Array.isArray(errors?.tiers) &&
          (errors?.tiers[index]?.coverageAmount ||
            errors?.tiers[index]?.premiumAmount);
        return {
          title: `Tier ${index + 1}`,
          hasDelete: tiers.length > 1,
          formComponent: <Content idx={index} update={update} tiers={tiers} />,
          info: [
            {
              title: 'Coverage Amount',
              value: coverageAmount
                ? new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    minimumFractionDigits: 2,
                  }).format(Number(coverageAmount))
                : null,
            },
            {
              title: 'Premium Amount',
              value: premiumAmount
                ? new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    minimumFractionDigits: 2,
                  }).format(Number(premiumAmount))
                : null,
            },
          ],
          onDelete: () => handleRemoveTier(index),
          error: tierError,
        };
      }),
    },
  ];

  const onSubmit = async (formData: FormValuesInsurance) => {
    try {
      const { facilityIds, tiers, name } = formData;

      const selectedFacilityIds = facilityIds?.map(
        (facility) => +facility?.value || 0,
      );
      const reqTiersData = tiers.map(
        ({ id, coverageAmount, premiumAmount }: Tier & { id?: number }) => ({
          id,
          coverageAmount,
          premiumAmount,
        }),
      );
      const updatedFormData = {
        tiers: reqTiersData,
        name,
        facilityIds: selectedFacilityIds,
      };

      if (id) {
        await updateInsurance({ id, data: updatedFormData });
      } else {
        await createInsurance({
          data: updatedFormData,
          facility: selectedFacilityIds || [],
        });
      }

      reset();
      localStorage.removeItem('insuranceForm');
      toast.success(
        id
          ? 'Insurance updated successfully!'
          : 'Insurance created successfully!',
      );
      onClose();
      await queryClient.invalidateQueries([
        'insurance',
      ] as InvalidateQueryFilters);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'An unknown error occurred',
      );
    }
  };

  const isPending = isUpdating || isFetching || isCreating;
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex h-full flex-col justify-between gap-2"
      >
        <MultiStepForm
          data={formData}
          page={`${isEdit ? 'Edit' : 'Create'} Insurance Company`}
          onClose={onClose}
          isPending={isPending}
          isEdit={isEdit}
          handleAdd={handleAddTier}
        />
        {!isEdit && <FormPersist formKey="insuranceForm" />}
      </form>
    </FormProvider>
  );
};

export default InsuranceForm;
