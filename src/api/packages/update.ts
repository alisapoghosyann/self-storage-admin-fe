import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_PACKAGES } from './path';
import { Package, PackagesValues } from '@/types/data-types/packages';
import Cookies from 'js-cookie';

interface UpdatePackageRequest {
  id: string;
  data: PackagesValues;
}

const updatePackage = async ({
  id,
  data,
}: UpdatePackageRequest): Promise<Package> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';
    const formData = new FormData();

    formData.append('name', data.name);
    formData.append('unitDimensionId', String(data.unitDimensionId ?? ''));
    formData.append('facilityId', data.facilityId ?? '');

    if (data.packageImage) {
      formData.append('packageImage', data.packageImage[0]);
    }

    if (data.types) {
      formData.append('types', JSON.stringify(data.types));
    }

    const result: Package = await API.patch(
      `${PATH_PACKAGES}/${companyId}/${id}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );

    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during package update';

    throw new Error(message);
  }
};

const useUpdatePackage = (): UseMutationResult<
  Package,
  Error,
  UpdatePackageRequest
> => {
  return useMutation({
    mutationKey: [PATH_PACKAGES],
    mutationFn: updatePackage,
  });
};

export { useUpdatePackage };
