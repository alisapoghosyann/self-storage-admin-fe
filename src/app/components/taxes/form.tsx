import { useSearchParams } from 'next/navigation';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import Spinner from '@/app/reusable/spinner';
import { toast } from 'react-toastify';
import SelectFacility from '@/app/reusable/facility-select';
import { useGetTax } from '@/api/taxes/get';
import { useUpdateTax } from '@/api/taxes/update';
import { useCreateTax } from '@/api/taxes/create';
import { validationSchema, FormValues } from './validation';
import { twMerge } from 'tailwind-merge';
import FormPersist from '@/app/reusable/form-persist';
import SuffixFt from '@/app/elements/suffix-ft';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';
import TextArea from '@/app/elements/textarea';
import { TaxPayload } from '@/types/data-types/tax';
import { useGetAvailableRates } from '@/api/taxes/unavailableRates';
import { useMemo } from 'react';
import QuestionMarkSVG from '@/assets/icons/question-mark.svg';
import Tooltip from '@/app/reusable/tooltip/tooltip';
import InfoNote from '@/app/elements/info-note/info-note';

type Facility = {
  id: number;
  name: string;
};

type UnavailableRate = {
  id: number;
  name: string;
  rentalRate?: number;
  merchandiseRate?: number;
  feeRate?: number;
  facilities: Facility[];
};

type RateKey = 'rentalRate' | 'merchandiseRate' | 'feeRate';

const TaxesForm = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  if (!isEdit) {
    const localtaxes = localStorage.getItem('taxesForm');

    return (
      <TaxesFormChild
        onClose={onClose}
        isEdit={isEdit}
        {...(localtaxes && {
          defaultValues: {
            ...JSON.parse(localtaxes),
          },
        })}
      />
    );
  }

  const searchParams = useSearchParams();
  const id = isEdit ? searchParams.get('id') : '';
  const { data: taxData, isFetching } = useGetTax({
    id: id || '',
  });

  if (isFetching) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!taxData) return null;

  return (
    <TaxesFormChild
      onClose={onClose}
      isEdit={isEdit}
      defaultValues={{
        ...taxData,
        name: taxData.name,
        rentalRate: taxData.rentalRate ?? '',
        merchandiseRate: taxData.merchandiseRate ?? '',
        feeRate: taxData.feeRate ?? '',
        description: taxData.description ?? '',
        facilityIds: taxData?.facilityList?.map((facility) => {
          return {
            label: facility.name,
            value: facility.id,
          };
        }),
      }}
    />
  );
};

const TaxesFormChild = ({
  isEdit,
  onClose,
  defaultValues,
}: {
  onClose: () => void;
  isEdit?: boolean;
  defaultValues?: Omit<TaxPayload, 'facilityIds'> & {
    facilityIds: { value: number; label: string }[];
  };
}) => {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const methods = useForm<FormValues>({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur',
    ...(defaultValues && { defaultValues }),
  });

  const { mutateAsync: updateTax, isPending: isUpdating } = useUpdateTax();
  const { mutateAsync: createTax, isPending: isCreating } = useCreateTax();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
    setError,
    clearErrors,
  } = methods;

  const facilityIds = useWatch<FormValues>({
    name: 'facilityIds',
    control: methods.control,
  });

  const facilityIdValues = useMemo(() => {
    if (Array.isArray(facilityIds)) {
      return facilityIds?.map((f) => f.value) ?? [];
    }
    return [];
  }, [facilityIds]);

  const { data: unavailableRatesData, isFetching: isAvailableRatesFetching } =
    useGetAvailableRates({
      facilityIds: facilityIdValues,
    });

  const onSubmit = async (formData: FormValues) => {
    const {
      facilityIds,
      name,
      description,
      rentalRate,
      merchandiseRate,
      feeRate,
    } = formData;

    const selectedFacilityIds =
      facilityIds?.map((facility) => facility.value) ?? [];
    const updatedFormData: TaxPayload = {
      name,
      description,
      rentalRate: String(formatNotWholeNumbers(rentalRate ?? '')) || '',
      merchandiseRate:
        String(formatNotWholeNumbers(merchandiseRate ?? '')) || '',
      feeRate: String(formatNotWholeNumbers(feeRate ?? '')) || '',
      facilityIds: selectedFacilityIds,
    };

    try {
      if (id) {
        await updateTax({ id, data: updatedFormData });
      } else {
        await createTax({
          data: updatedFormData,
          facility: selectedFacilityIds,
        });
      }
      reset();
      localStorage.removeItem('taxesForm');
      toast.success(
        id ? 'Tax updated successfully!' : 'Tax created successfully!',
      );
      onClose();
      await queryClient.invalidateQueries(['taxes'] as InvalidateQueryFilters);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage as string);
    }
  };

  const watchedRental = watch('rentalRate');
  const watchedMerchandise = watch('merchandiseRate');
  const watchedFee = watch('feeRate');

  const unavailableRates: UnavailableRate[] = unavailableRatesData?.data ?? [];

  const filterUnavailableRates = (rateName: string) => {
    return unavailableRates.some((rateObj) => rateName in rateObj);
  };

  const isRentalIncludedInUnavaileableRates =
    filterUnavailableRates('rentalRate');
  const isMerchandiseIncludedInUnavailableRates =
    filterUnavailableRates('merchandiseRate');
  const isFeesIncludedInUnavailableRates = filterUnavailableRates('feeRate');

  const isRentalRateDisabled = isEdit
    ? !watchedRental && isRentalIncludedInUnavaileableRates
    : isRentalIncludedInUnavaileableRates;

  const isMerchandiseRateDisabled = isEdit
    ? !watchedMerchandise && isMerchandiseIncludedInUnavailableRates
    : isMerchandiseIncludedInUnavailableRates;

  const isFeeRateDisabled = isEdit
    ? !watchedFee && isFeesIncludedInUnavailableRates
    : isFeesIncludedInUnavailableRates;

  const getDataOfUnavailableRate = (rateName: RateKey): UnavailableRate => {
    const dataOfUnavailableRate = unavailableRates.find(
      (rateObj) => rateName in rateObj,
    );
    return dataOfUnavailableRate ?? ({} as UnavailableRate);
  };

  const labelWithTooltip = (label: string, showIcon: boolean) => {
    return (
      <div className="flex items-center gap-2">
        <div>{label} Tax Rate</div>
        {showIcon && (
          <Tooltip
            message={`${label} tax rate is already assigned to the facilities, so you can't set a new one.`}
            tooltipClassName="w-[330px] text-xs left-[-55px] p-3"
            tooltipArrowClassName="left-[65px]"
          >
            <div className="flex items-center">
              <QuestionMarkSVG />
            </div>
          </Tooltip>
        )}
      </div>
    );
  };

  const validateAtLeastOneRate = () => {
    const enabledFields: { key: RateKey; label: string }[] = [];

    if (!isRentalRateDisabled)
      enabledFields.push({ key: 'rentalRate', label: 'Rental' });
    if (!isMerchandiseRateDisabled)
      enabledFields.push({ key: 'merchandiseRate', label: 'Merchandise' });
    if (!isFeeRateDisabled)
      enabledFields.push({ key: 'feeRate', label: 'Fee' });

    const isAnyFilled =
      (enabledFields.find((f) => f.key === 'rentalRate') && !!watchedRental) ||
      (enabledFields.find((f) => f.key === 'merchandiseRate') &&
        !!watchedMerchandise) ||
      (enabledFields.find((f) => f.key === 'feeRate') && !!watchedFee);

    if (!isAnyFilled) {
      const message = `Either ${
        enabledFields.length === 1
          ? enabledFields[0].label
          : enabledFields.length === 2
            ? `${enabledFields[0].label} or ${enabledFields[1].label}`
            : `${enabledFields
                .slice(0, -1)
                .map((f) => f.label)
                .join(
                  ', ',
                )} or ${enabledFields[enabledFields.length - 1].label}`
      } Tax Rate must be filled.`;

      for (const { key } of enabledFields) {
        setError(key, { type: 'manual', message });
      }
    } else {
      clearErrors(['rentalRate', 'merchandiseRate', 'feeRate']);
    }
  };

  return (
    <div>
      <FormProvider {...methods}>
        {!isEdit && <FormPersist formKey="taxesForm" />}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full flex-col justify-between gap-4"
        >
          <div
            className={twMerge(
              'flex h-[calc(100vh-226px)] flex-col gap-4 overflow-auto',
            )}
          >
            <SelectFacility page="Tax" isEdit={isEdit} />
            <TextField
              {...register('name')}
              isRequired
              id="name"
              label="Tax Name"
              placeholder="Tax Name"
              maxLength={50}
              error={errors.name?.message as string}
            />
            <TextArea
              {...register('description')}
              maxLength={150}
              id="description"
              label="Description"
              placeholder="Description"
            />
            <div className="flex flex-col gap-2">
              <TextField
                {...register('rentalRate')}
                value={isRentalRateDisabled ? '' : (watchedRental ?? '')}
                id="rentalRate"
                name="rentalRate"
                withController
                onChange={(e, field) => {
                  const value = formatNotWholeNumbers(e.target.value, 100);
                  return !value ? (value === '' ? value : field?.value) : value;
                }}
                onBlur={validateAtLeastOneRate}
                label={
                  unavailableRatesData && filterUnavailableRates('rentalRate')
                    ? labelWithTooltip('Rental', isRentalRateDisabled)
                    : 'Rental Tax Rate'
                }
                placeholder="Rental Tax Rate"
                suffixIcon={
                  isAvailableRatesFetching ? (
                    <div className="mr-2 h-4 w-4">
                      <Spinner />
                    </div>
                  ) : (
                    <SuffixFt text="%" />
                  )
                }
                error={errors.rentalRate?.message as string}
                disabled={isRentalRateDisabled}
              />
              {isRentalRateDisabled && (
                <InfoNote
                  getDataOfUnavailableRate={getDataOfUnavailableRate}
                  nameOfRate="rentalRate"
                />
              )}
            </div>
            <div className="flex flex-col gap-2">
              <TextField
                {...register('merchandiseRate')}
                value={
                  isMerchandiseRateDisabled ? '' : (watchedMerchandise ?? '')
                }
                id="merchandiseRate"
                name="merchandiseRate"
                withController
                onChange={(e, field) => {
                  const value = formatNotWholeNumbers(e.target.value, 100);
                  return !value ? (value === '' ? value : field?.value) : value;
                }}
                onBlur={validateAtLeastOneRate}
                label={
                  unavailableRatesData &&
                  filterUnavailableRates('merchandiseRate')
                    ? labelWithTooltip('Merchandise', isMerchandiseRateDisabled)
                    : 'Merchandise Tax Rate'
                }
                placeholder="Merchandise Tax Rate"
                suffixIcon={
                  isAvailableRatesFetching ? (
                    <div className="mr-2 h-4 w-4">
                      <Spinner />
                    </div>
                  ) : (
                    <SuffixFt text="%" />
                  )
                }
                error={errors.merchandiseRate?.message as string}
                disabled={isMerchandiseRateDisabled}
              />
              {isMerchandiseRateDisabled && (
                <InfoNote
                  getDataOfUnavailableRate={getDataOfUnavailableRate}
                  nameOfRate="merchandiseRate"
                />
              )}
            </div>
            <div className="flex flex-col gap-2">
              <TextField
                {...register('feeRate')}
                value={isFeeRateDisabled ? '' : (watchedFee ?? '')}
                id="feeRate"
                name="feeRate"
                withController
                onChange={(e, field) => {
                  const value = formatNotWholeNumbers(e.target.value, 100);
                  return !value ? (value === '' ? value : field?.value) : value;
                }}
                onBlur={validateAtLeastOneRate}
                label={
                  unavailableRatesData && filterUnavailableRates('feeRate')
                    ? labelWithTooltip('Fee', isFeeRateDisabled)
                    : 'Fee Tax Rate'
                }
                placeholder="Fee Tax Rate"
                suffixIcon={
                  isAvailableRatesFetching ? (
                    <div className="mb-2 mr-2 h-4 w-4">
                      <Spinner />
                    </div>
                  ) : (
                    <SuffixFt text="%" />
                  )
                }
                error={errors.feeRate?.message as string}
                disabled={isFeeRateDisabled}
              />
              {isFeeRateDisabled && (
                <InfoNote
                  getDataOfUnavailableRate={getDataOfUnavailableRate}
                  nameOfRate="feeRate"
                />
              )}
            </div>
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
    </div>
  );
};

export default TaxesForm;
