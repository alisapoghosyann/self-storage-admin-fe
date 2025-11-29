'use client';
import {
  useForm,
  FormProvider,
  FieldErrors,
  useFieldArray,
} from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { validationSchema } from './validation';
import { useCreatePackages } from '@/api/packages/create';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import {
  FormData,
  PackagesValues,
  TypeName,
} from '@/types/data-types/packages';
import { useGetPackages } from '@/api/packages/get';
import { useSearchParams } from 'next/navigation';
import { useUpdatePackage } from '@/api/packages/update';
import Spinner from '@/app/reusable/spinner';
import MultiStepForm from '@/app/reusable/multi-step-form';
import GeneralInformation from './general-information';
import Content from './type-content';
import FormPersist from '@/app/reusable/form-persist';
import { useMemo } from 'react';
import { useUnitsLazy } from '@/api/units/lazy';

const CreateStoragePackages = ({
  onClose,
  isEdit,
}: {
  onClose: () => void;
  isEdit?: boolean;
}) => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const { data: packageData, isFetching } = useGetPackages({ id: id || '' });

  const { data: unit, fetchNextPage } = useUnitsLazy({});

  const unitsDataOptions = unit?.pages.flatMap((page) => page.data) || [];

  const { mutateAsync: updatePackage, isPending: isUpdating } =
    useUpdatePackage();
  const { mutateAsync: createPackage, isPending } = useCreatePackages();

  const methods = useForm({
    mode: 'onBlur',
    resolver: yupResolver(validationSchema),
    values: packageData,
    defaultValues: {
      ...JSON.parse(localStorage.getItem('packagesForm') || '{}'),
      typeName: JSON.parse(localStorage.getItem('packagesForm') || '{}')
        .typeName ?? [
        {
          typeName: '',
        },
      ],
      currentStep: null,
    },
  });

  const queryClient = useQueryClient();
  const {
    handleSubmit,
    watch,
    formState: { errors },
  } = methods;
  const {
    fields: typeNameArray,
    append,
    remove,
    update,
  } = useFieldArray({
    name: 'typeName',
    control: methods.control,
  }) as {
    fields: {
      typeName: string;
    }[];
    append: (item: { typeName: string }) => void;
    remove: (index: number) => void;
    update: (index: number, item: TypeName) => void;
  };

  const onSubmit = async (formData: FormData) => {
    try {
      const transformedData: PackagesValues = {
        name: formData.packageName,
        unitDimensionId:
          formData?.unitDimension && Number(formData?.unitDimension?.value),
        facilityId: formData?.facilityIds?.value.toString(),
        packageImage: formData?.packageImage,
        types: formData?.typeName?.map((type) => {
          const selectedUnit = unitsDataOptions.find(
            (unit) => unit.id === Number(type.exampleUnit?.value),
          );
          const pricing = selectedUnit?.pricingGroup?.pricing ?? [];
          const featureIds =
            selectedUnit?.filters?.flatMap((filter) =>
              filter.selectedOptions.map((option) => option.id),
            ) ?? [];
          const unitIds = [
            Number(type.exampleUnit?.value),
            type.excludedUnits?.map((unit) => Number(unit.value)),
          ]
            .flat()
            .filter((value) => value !== undefined);
          const uniqueUnitIds = [...new Set(unitIds)];
          const priceEntires =
            pricing.map((priceEntry) => priceEntry.price) ?? [];

          return {
            name: type.typeName || '',
            exampleUnitId: +type.exampleUnit?.value || 0,
            price: Number(priceEntires[0]),
            features: featureIds.map(Number),
            units: uniqueUnitIds.map(Number),
            ...(Number(type?.packageTypeId)
              ? { packageTypeId: Number(type.packageTypeId) }
              : {}),
          };
        }),
      };
      const value = formData?.facilityIds?.value;
      const facilitIds = value ? [value] : [];

      if (id) {
        await updatePackage({ id, data: transformedData });
      } else {
        await createPackage({
          data: transformedData,
          facility: facilitIds,
        });
      }

      methods.reset();
      onClose();
      localStorage.removeItem('packagesForm');
      await queryClient.invalidateQueries([
        'packages',
      ] as InvalidateQueryFilters);
      toast.success(`Package ${isEdit ? 'updated' : 'created'} successfully!`);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage);
    }
  };

  const packageName = methods.watch('packageName');
  const unitDimension = methods.watch('unitDimension');
  const facilityIds = methods.watch('facilityIds');
  const packageImage = methods.watch('packageImage');

  const url = useMemo(() => {
    return packageImage && typeof packageImage === 'string'
      ? packageImage
      : packageImage?.length
        ? URL?.createObjectURL(packageImage[0])
        : '';
  }, [packageImage]);

  if (isFetching) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner />
      </div>
    );
  }

  const areTypesValid = (typeNameArray as TypeName[])?.every((_, index) => {
    const typeNameError = (
      errors?.typeName as FieldErrors<FormData>['typeName']
    )?.[index]?.typeName;
    const exampleUnitError = (
      errors?.typeName as FieldErrors<FormData>['typeName']
    )?.[index]?.exampleUnit;
    const typeNameValue = typeNameArray[index].typeName;
    const exampleUnitValue = (typeNameArray as TypeName[])[index].exampleUnit;

    return (
      typeNameValue && exampleUnitValue && !typeNameError && !exampleUnitError
    );
  });

  const handleAddUnitPackageType = () => {
    append({
      typeName: '',
    });
  };

  const handleDeleteType = (index: number) => {
    remove(index);
  };

  const isGeneralInfoValid =
    !!watch('facilityIds') &&
    !!watch('packageName') &&
    !!watch('unitDimension') &&
    !errors?.facilityIds &&
    !errors?.unitDimension &&
    !errors?.packageName;

  const formData = [
    {
      title: 'General Information',
      formComponent: <GeneralInformation isEdit={isEdit} />,
      info: [
        {
          title: 'Package Name',
          value: packageName,
        },
        {
          title: 'Facility',
          value: facilityIds?.label,
        },
        {
          title: 'Unit Size',
          value: unitDimension?.label || '',
        },
        {
          title: 'Package Image',
          img: url,
          value: packageImage?.length ? 'Package Image' : '',
        },
      ],
      isFormValid: isGeneralInfoValid,
      error:
        !!errors?.packageName ||
        !!errors?.unitDimension ||
        !!errors?.facilityIds,
    },
    {
      title: 'Types',
      hasAdd: typeNameArray.length <= 2,
      nestedContent: typeNameArray?.map((type, index) => {
        const typeError =
          Array.isArray(errors?.typeName) &&
          (errors?.typeName[index]?.typeName ||
            errors?.typeName[index]?.exampleUnit ||
            errors?.typeName[index]?.units);
        return {
          title: type?.typeName || `Type ${index + 1}`,
          hasDelete: typeNameArray.length > 1,
          onDelete: () => handleDeleteType(index),
          formComponent: (
            <Content
              idx={index}
              key={index}
              update={update}
              fetchNextPageProp={fetchNextPage}
            />
          ),
          error: typeError,
          info: [
            { title: 'Type Name', value: type?.typeName },
            {
              title: 'Example Unit',
              value: (type as TypeName)?.exampleUnit?.label,
            },
            {
              title: 'Units Selected',
              value: (type as TypeName)?.units?.length || 0,
            },
          ],
        };
      }),
      isFormValid: areTypesValid,
      error: Array.isArray(errors?.typeName) && !!errors?.typeName?.length,
    },
  ];

  return (
    <div className="h-full">
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex h-full flex-col justify-between gap-2"
        >
          <MultiStepForm
            isEdit={isEdit}
            data={formData}
            isPending={isFetching || isUpdating || isPending}
            page={`${!isEdit ? 'Create' : 'Edit'} Storage Unit Package`}
            onClose={onClose}
            handleAdd={handleAddUnitPackageType}
          />
          {!isEdit && (
            <FormPersist formKey="packagesForm" exclude={['packageImage']} />
          )}
        </form>
      </FormProvider>
    </div>
  );
};

export default CreateStoragePackages;
