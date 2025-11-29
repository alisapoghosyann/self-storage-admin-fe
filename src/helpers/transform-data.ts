import { FormData, Package } from '@/types/data-types/packages';

export const transformData = (data: Package): FormData => {
  return {
    packageName: data.name.trim(),
    unitDimension: {
      value: data?.unitDimension?.id?.toString(),
      label: `${data?.unitDimension.x}x${data?.unitDimension.y}x${data?.unitDimension.z}`,
    },
    ...(data?.packageImage ? { packageImage: data.packageImage } : {}),
    facilityIds: { value: data.facility.id, label: data.facility.name },
    typeName:
      data.packageTypes?.map((type) => ({
        packageTypeId: type.id,
        typeName: type.name || '',
        exampleUnit: {
          value: type.exampleUnit?.id?.toString() || '',
          label: type.exampleUnit?.name || '',
        },
      })) || [],
  };
};
