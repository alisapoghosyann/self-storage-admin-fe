import TextField from '@/app/elements/input/input';
import SelectWrapper from '@/app/elements/select/select';
import FileUpload from '@/app/reusable/file/file-upload';
import { Controller, useFormContext } from 'react-hook-form';
import { useDimensionsLazy } from '@/api/dimensions/lazy';
import SelectFacility from '@/app/reusable/facility-select';
import { useMemo } from 'react';
import { isValidHttpUrl } from '@/helpers/check-valid-url';

const GeneralInformation = ({ isEdit }: { isEdit?: boolean }) => {
  const {
    register,
    formState: { errors },
    control,
    setValue,
    watch,
  } = useFormContext();
  const facility = watch().facilityIds;

  const {
    data: dimensionDetail,
    isLoading: isLoadingDimensions,
    isFetching: isFetchingDimensions,
    isFetchingNextPage,
    fetchNextPage,
  } = useDimensionsLazy({
    pageSize: 10,
    facility: facility?.value,
    enabled: !!facility?.value,
  });
  const dimensionData = dimensionDetail?.pages.flatMap((page) => page.data);

  const dimentionsOptions = dimensionData?.map((dimentions) => ({
    value: dimentions.id,
    label: `${dimentions.x}x${dimentions.y}x${dimentions.z}`,
  }));
  const handleFileChange = (file: File[]) => {
    setValue('packageImage', file);
  };
  const packageImage = watch('packageImage');
  const imageUrl = watch('packageImageUrl');

  const url = useMemo(() => {
    if (!packageImage) return imageUrl;

    const isUrl =
      typeof packageImage === 'string' || isValidHttpUrl(packageImage);
    if (isUrl) return packageImage;

    if (
      Array.isArray(packageImage) &&
      packageImage.length &&
      packageImage[0] instanceof File
    ) {
      return URL.createObjectURL(packageImage[0]);
    }

    return '';
  }, [packageImage, imageUrl]);

  return (
    <div className="flex w-[437px] flex-col gap-7">
      <div className="overflow-position flex min-h-[calc(100vh-200px)] max-w-[550px] flex-col gap-4 overflow-y-auto">
        <Controller
          name="packageImage"
          control={control}
          render={({ field }) => (
            <FileUpload
              acceptedTypes={{ 'image/*': [] }}
              maxFiles={1}
              onFilesChange={handleFileChange}
              className="max-w-content flex h-[200px] max-h-[300px] w-full items-start justify-center overflow-hidden"
              files={field.value}
              placeholder="Insert Image"
              value="Package Image"
              currentImageUrl={url}
            />
          )}
        />

        <SelectFacility
          page="Package"
          isMulti={false}
          isEdit={isEdit}
          onFacilityChange={() => {
            setValue('unitDimension', null);
            setValue('typeName', null);
          }}
        />

        <TextField
          {...register('packageName')}
          placeholder="Package Name"
          id="packageName"
          label="Package Name"
          isRequired
          maxLength={50}
          error={errors.packageName?.message as string}
          inputClassName="font-medium"
        />
        <Controller
          {...register('unitDimension')}
          control={control}
          render={({ field }) => (
            <SelectWrapper
              {...field}
              isDisabled={!facility}
              isClearable={false}
              closeMenuOnSelect={false}
              options={
                !isFetchingNextPage && isFetchingDimensions
                  ? []
                  : dimentionsOptions
              }
              isLoading={isLoadingDimensions || isFetchingDimensions}
              placeholder="Select Dimension"
              controlClassname="py-0 !min-h-[56.18px] bg-white"
              label="Dimension"
              isRequired
              hasMore={true}
              loadMore={fetchNextPage}
              error={errors.unitDimensionId?.message as string}
            />
          )}
        />
      </div>
    </div>
  );
};

export default GeneralInformation;
