'use client';
import { useSearchParams } from 'next/navigation';
import { FormProvider, useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { useCreateMerchandise } from '@/api/merchandise/create';
import MultiStepForm from '@/app/reusable/multi-step-form';
import GeneralInformation from './general-information';
import Inventory from './inventory';
import FormPersist from '@/app/reusable/form-persist';
import { validationSchema } from './validation';
import Spinner from '@/app/reusable/spinner';
import { IFormData, Prices } from '@/types/data-types/merchandise';
import {
  MerchandiseFacilities,
  useUpdateMerchandise,
} from '@/api/merchandise/update';
import { useMerchandiseById } from '@/api/merchandise/get';
import SelectFacility from '@/app/reusable/facility-select';
import { useFacilityStore } from '@/store/zustand/facility';
import Cookies from 'js-cookie';
import { useMemo } from 'react';
import { isValidHttpUrl } from '@/helpers/check-valid-url';

const MerchandiseForm = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const facility = searchParams.get('facility');
  const selectedFacilityIds = facility ? facility.split(',') : undefined;

  const { data: merchandiseData, isFetching } = useMerchandiseById({
    merchandiseId: id || '',
    facilityIds: selectedFacilityIds?.map((item) => Number(item)),
  });

  const { mutateAsync: updateMerchandise, isPending: isUpdating } =
    useUpdateMerchandise();
  const { facilityData: facilitiesData } = useFacilityStore();
  const { mutateAsync: createMerchandise, isPending } = useCreateMerchandise();

  const facilityIds = merchandiseData?.facilityMerchandises.map(
    (facilityMerch) => {
      const facility = facilitiesData?.find(
        (item) => item?.name === facilityMerch?.facilityName,
      );
      if (facility) {
        return {
          value: Number(facility?.id),
          label: facility?.name,
        };
      }
    },
  );

  const methods = useForm({
    resolver: yupResolver(
      validationSchema({ merchandisImageNullable: isEdit }),
    ),
    defaultValues: {
      ...JSON.parse(localStorage.getItem('merchandiseForm') || '{}'),
      prices: JSON.parse(localStorage.getItem('merchandiseForm') || '{}')
        .prices ?? [{ price: '', inventory: '' }],
      currentStep: null,
    },
    values: {
      ...merchandiseData,
      facilityIds,
    },
    mode: 'onBlur',
  });

  const queryClient = useQueryClient();
  const {
    handleSubmit,
    getValues,
    formState: { errors },
    watch,
    trigger,
  } = methods;

  const {
    fields: prices,
    update,
    append,
    remove,
  } = useFieldArray({
    name: 'prices',
    control: methods.control,
  }) as {
    fields: Prices[];
    append: (item: Prices) => void;
    remove: (index: number) => void;
    update: (index: number, item: Prices) => void;
  };

  const companyId = Cookies.get('companyId') ?? '';
  const onSubmit = async (formData: IFormData) => {
    try {
      const facilityMerchandises = (formData?.facilityIds || []).map(
        ({ value }: { label: string; value: number }, index: number) => ({
          facilityId: value,
          price: formData.prices?.[index]?.price ?? 0,
          inventory: formData.prices?.[index]?.inventory ?? 0,
        }),
      ) as MerchandiseFacilities[];
      const payload = {
        ...formData,
        facilityData: facilityMerchandises,
        facilityMerchandises,
      };
      if (id) {
        await updateMerchandise({
          companyId: companyId,
          merchandiseId: id,
          facilityData: payload,
        });
      } else {
        await createMerchandise(payload);
      }

      methods.reset();
      onClose();
      localStorage.removeItem('merchandiseForm');
      await queryClient.invalidateQueries([
        'merchandise',
      ] as InvalidateQueryFilters);

      toast.success(
        id
          ? 'Merchandise updated successfully!'
          : 'Merchandise created successfully!',
      );
    } catch (error) {
      const errorMessage =
        (error as { response?: { data: { message: string } } }).response?.data
          .message || 'An unknown error occurred';
      toast.error(errorMessage);
    }
  };
  const merchandiseImage = watch('merchandiseImage');
  const merchandiseImageUrl = watch('merchandiseImageUrl');
  const name = watch('name');

  const url = useMemo(() => {
    if (merchandiseImage) {
      methods.setValue('merchandiseImageUrl', '');
    }
    if (!merchandiseImage || !merchandiseImage.length) {
      return merchandiseImageUrl || '';
    }
    const isUrl = isValidHttpUrl(merchandiseImage);
    return isUrl ? merchandiseImage : URL?.createObjectURL(merchandiseImage[0]);
  }, [merchandiseImageUrl, merchandiseImage]);

  if (isFetching) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }
  const facilityList = Array.isArray(getValues('facilityIds'))
    ? getValues('facilityIds')
    : [];

  const isGeneralInfoValid =
    (!!getValues('merchandiseImage') || !!getValues('merchandiseImageUrl')) &&
    !!getValues('name') &&
    !errors?.merchandiseImage &&
    !errors?.name;

  const priceErrors = prices.some((priceItem, index) => {
    return (
      Array.isArray(errors.prices) &&
      (errors?.prices?.[index]?.price || errors?.prices?.[index]?.inventory)
    );
  });
  const isFacilitiesValid = !!getValues('facilityIds') && !errors?.facilityIds;

  const nestedContent =
    facilityList &&
    facilityList.map((_facility: { name: string }, index: number) => {
      const price = watch(`prices[${index}].price`) || '';
      const inventory = watch(`prices[${index}].inventory`) || '';
      const prices = [];
      prices[index] = {
        price,
        inventory,
      };
      const priceError =
        Array.isArray(errors?.prices) &&
        (errors?.prices[index]?.price || errors?.prices[index]?.inventory);
      return {
        title: facilityList[index]?.label,
        formComponent: (
          <Inventory idx={index} update={update} prices={prices} />
        ),
        info: [
          {
            title: 'Price',
            value: prices[index].price
              ? new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                  minimumFractionDigits: 2,
                }).format(Number(prices[index].price))
              : null,
          },
          {
            title: 'Inventory',
            value: prices[index].inventory,
          },
        ],
        onDelete: () => {},
        error: priceError,
      };
    });

  const formData = [
    {
      title: 'General Information',
      formComponent: <GeneralInformation />,
      info: [
        {
          title: '',
          img: url,
          value: merchandiseImage?.length ? 'Merchandise Image' : '',
        },
        {
          title: 'Name',
          value: name,
        },
      ],
      isFormValid: isGeneralInfoValid,
      error: !!errors?.merchandiseImage || !!errors?.name,
    },
    {
      title: 'Facility(ies)',
      formComponent: (
        <SelectFacility
          page="Merchandise"
          isMulti={true}
          isEdit={isEdit}
          labelText="Facility(ies)"
          placeholder="Select Facility(ies)"
          onFacilityChange={(newFacilities) => {
            methods.setValue('facilityIds', newFacilities, {
              shouldDirty: true,
              shouldValidate: true,
            });
            if (isEdit) {
              const currentPrices = methods.getValues('prices') || [];

              const newPricesNeeded =
                newFacilities.length - currentPrices.length;
              if (newPricesNeeded > 0) {
                for (let i = 0; i < newPricesNeeded; i++) {
                  append({ price: '', inventory: '' });
                }
              } else if (newPricesNeeded < 0) {
                for (
                  let i = currentPrices.length - 1;
                  i >= newFacilities.length;
                  i--
                ) {
                  remove(i);
                }
              }
              trigger('prices');
            }
          }}
        />
      ),
      info: [
        {
          title: 'Facility(ies)',
          value: Array.isArray(watch('facilityIds'))
            ? watch('facilityIds')
                ?.map((elem: { label: string }) => elem?.label)
                .filter(Boolean)
                .join(', ')
            : watch('facilityIds')?.label || '',
        },
      ],
      isFormValid: isFacilitiesValid,
      error: !!errors?.facilityIds,
    },
    {
      title: 'Price & Inventory',
      isFormValid:
        Array.isArray(nestedContent) && nestedContent.length > 0
          ? nestedContent.every(
              (nestedItem: {
                info?: { title: string; value: string | number | null }[];
              }) => {
                const price = nestedItem.info?.find(
                  (i) => i.title === 'Price',
                )?.value;
                const inventory = nestedItem.info?.find(
                  (i) => i.title === 'Inventory',
                )?.value;
                return (
                  price !== null &&
                  price !== '' &&
                  inventory !== null &&
                  inventory !== ''
                );
              },
            )
          : false,
      error: priceErrors,
      nestedContent,
    },
  ];

  return (
    <div className="h-full">
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full flex-col justify-between gap-4"
        >
          <MultiStepForm
            isEdit={isEdit}
            data={formData}
            isPending={isFetching || isUpdating || isPending}
            page={isEdit ? 'Edit Merchandise' : 'Create Merchandise'}
            onClose={onClose}
          />
          {!isEdit && (
            <FormPersist
              formKey="merchandiseForm"
              exclude={['merchandiseImage']}
            />
          )}
        </form>
      </FormProvider>
    </div>
  );
};

export default MerchandiseForm;
