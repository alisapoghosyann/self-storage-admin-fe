import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_PACKAGES } from './path';
import { PackageData } from '@/types/data-types/packages';
import Cookies from 'js-cookie';

const createPackages = async ({
  data,
  facility,
}: {
  data: PackageData;
  facility: number[];
}) => {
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

    const result = await API.post(
      `${PATH_PACKAGES}/create/${companyId}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        params: {
          facilityIds: facility,
        },
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during package creation';
    throw new Error(message);
  }
};
const useCreatePackages = () => {
  return useMutation({
    mutationKey: [PATH_PACKAGES],
    mutationFn: createPackages,
  });
};

export { useCreatePackages };
