import {
  useForm,
  FormProvider,
  useFieldArray,
  FieldValues,
  ControllerRenderProps,
} from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'react-toastify';
import { useSearchParams } from 'next/navigation';
import { useCreatePricingGroup } from '@/api/pricing-group/create';
import { useUpdatePricingGroup } from '@/api/pricing-group/update';
import { useGetPricingGroups } from '@/api/pricing-group/get';
import Spinner from '@/app/reusable/spinner';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import Button from '@/app/elements/button/button';
import SelectFacility from '@/app/reusable/facility-select';
import TextField from '@/app/elements/input/input';
import PricingItem from './item';
import { validationSchema } from './validation';
import {
  FacilityIds,
  IPricing,
  PricingValues,
  PricingItems,
} from '@/types/data-types/pricing-groups';
import FormPersist from '@/app/reusable/form-persist';
import SuffixFt from '@/app/elements/suffix-ft';
import { ChangeEvent } from 'react';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';
import getCurrency from '@/helpers/getCurrency';

interface FormValues extends PricingValues {
  facilityIds?: FacilityIds[];
}
const PricingGroupForm = ({
  onClose,
  isEdit = false,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  const currencyValue = getCurrency();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const { data, isFetching } = useGetPricingGroups({ id: id || '' });
  const methods = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onTouched',
    defaultValues: JSON.parse(
      localStorage.getItem('pricingGroupForm') ||
        `{
          "name": "",
          "basePrice": "",
          "pricingItems": [
            {
              "pricingPeriod": "",
              "pricingPlatform": "",
              "price": "",
              "currency": "USD"
            }
          ]
        }`,
    ),
    ...(isEdit && {
      values: {
        name: data?.name,
        basePrice: (
          (data?.basePrice !== undefined ? data?.basePrice : 0) / 100
        )?.toFixed(2),
        facilityIds: data?.facilityPricing?.map((elem) => ({
          label: elem?.facility?.name,
          value: Number(elem?.facility?.id),
        })),
        pricingItems: data?.pricing?.map((elem) => {
          return {
            id: elem?.id,
            currency: elem?.currency,
            pricingPeriod: elem?.pricingPeriod.toLocaleLowerCase(),
            price: parseFloat(elem?.price).toFixed(2),
            pricingPlatform: elem?.pricingPlatform.toLocaleLowerCase(),
          };
        }),
      },
    }),
  });

  const {
    reset,
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = methods;
  const { fields, append, remove } = useFieldArray<
    PricingItems,
    'pricingItems'
  >({
    control: methods.control,
    name: 'pricingItems',
  });

  const queryClient = useQueryClient();
  const { mutateAsync: createPricing, isPending } = useCreatePricingGroup();
  const { mutateAsync: updatePricing, isPending: isPendingUpdate } =
    useUpdatePricingGroup();

  const onSubmit = async (formData: FormValues) => {
    try {
      const {
        facilityIds: facility,
        name,
        facilityPricing,
        pricing,
        pricingItems,
        basePrice,
      } = formData;
      const facilityIds = facility?.map((facility) => facility.value);

      if (id) {
        await updatePricing({
          id,
          data: { ...formData, basePrice: Number(basePrice) },
        });
      } else {
        await createPricing({
          data: {
            name,
            facilityPricing,
            pricing,
            pricingItems,
            facilityIds,
            basePrice: Number(basePrice),
          },
          facility: facilityIds || [],
        });
      }

      reset();
      onClose();
      localStorage.removeItem('pricingGroupForm');
      toast.success(
        id
          ? 'Pricing group updated successfully!'
          : 'Pricing group created successfully!',
      );
      await queryClient.invalidateQueries([
        'pricing-group',
      ] as InvalidateQueryFilters);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'An unknown error occurred',
      );
    }
  };

  const pricingItems: IPricing[] = watch('pricingItems');

  const monthlyCount =
    pricingItems?.filter((item) => item.pricingPeriod === 'monthly').length ||
    0;
  const annualCount =
    pricingItems?.filter((item) => item.pricingPeriod === 'annual').length || 0;

  const handleAddGroup = () => {
    if (fields.length >= 4) {
      toast.error('Maximum of 4 pricing groups allowed');
      return;
    }

    if (monthlyCount >= 2 && annualCount >= 2) {
      toast.error('Maximum limit reached for both monthly and annual groups');
      return;
    }

    append({ pricingPeriod: '', pricingPlatform: '', price: '', currency: '' });
  };

  if (isFetching) {
    return (
      <div className="flex h-full min-w-[525px] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  const handlePriceChange = (
    e: ChangeEvent<HTMLInputElement>,
    field?: ControllerRenderProps<FieldValues, string>,
  ) => {
    const value = formatNotWholeNumbers(e.target.value);
    return !value ? (value === '' ? value : field?.value) : value;
  };

  return (
    <div className="h-full min-w-[525px]">
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full w-[477px] flex-col justify-between gap-2"
        >
          {!isEdit && <FormPersist formKey="pricingGroupForm" />}
          <div className="overflow-position flex h-[calc(100vh-240px)] flex-col gap-4 overflow-y-auto">
            <SelectFacility page="Pricing Group" isEdit={isEdit} />
            <TextField
              {...register('basePrice')}
              placeholder="Base Price"
              id="basePrice"
              label="Base Price"
              labelClassName="mb-1"
              isRequired
              error={errors?.basePrice?.message as string}
              onChange={handlePriceChange}
              suffixIcon={<SuffixFt text={currencyValue} />}
              withController
            />
            <TextField
              {...register('name')}
              placeholder="Group Name"
              id="name"
              label="Group Name"
              labelClassName="mb-1"
              isRequired
              error={errors?.name?.message as string}
              maxLength={1000}
            />
            <Button
              type="button"
              variant="ghost"
              className="cursor-pointer rounded-xl border border-primary-600 px-2 text-primary-600"
              onClick={handleAddGroup}
            >
              Add Price Value
            </Button>
            {fields.map((item, index) => (
              <PricingItem
                key={item.id}
                index={index}
                remove={remove}
                fields={fields}
                watch={watch}
                monthlyCount={monthlyCount}
                annualCount={annualCount}
              />
            ))}
          </div>
          <div className="flex w-[477px] justify-end">
            <Button
              variant={isPending || isPendingUpdate ? 'loading' : 'primary'}
              disabled={isPending || isPendingUpdate || !isValid}
              type="submit"
              className="h-12 px-7 py-2 text-sm/[22.4px] font-bold"
            >
              {id ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default PricingGroupForm;
