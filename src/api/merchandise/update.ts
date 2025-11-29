import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';

export interface MerchandiseFacilities {
  facilityId?: string | number;
  price: number | string;
  inventory: number | string;
}

export interface MerchandiseData {
  facilityMerchandises: MerchandiseFacilities[];
  name: string;
  merchandiseImage: File[] | string;
  facilityData: MerchandiseFacilities[];
}

export interface UpdateMerchandiseRequest {
  companyId: string;
  merchandiseId: string;
  facilityData: MerchandiseData;
}

const updateMerchandise = async ({
  companyId,
  merchandiseId,
  facilityData,
}: UpdateMerchandiseRequest): Promise<MerchandiseData[]> => {
  try {
    const formData = new FormData();
    formData.append('name', facilityData.name);
    if (facilityData.merchandiseImage) {
      formData.append('merchandiseImage', facilityData.merchandiseImage[0]);
    }
    if (facilityData.facilityMerchandises) {
      formData.append(
        'facilityData',
        JSON.stringify(facilityData.facilityMerchandises),
      );
    }
    const result: MerchandiseData[] = await API.patch(
      `/merchandises/${companyId}/${merchandiseId}`,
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
      'Something went wrong during merchandise update';
    throw new Error(message);
  }
};

const useUpdateMerchandise = (): UseMutationResult<
  MerchandiseData[],
  Error,
  UpdateMerchandiseRequest
> => {
  const companyId = Cookies.get('companyId') ?? '';
  return useMutation({
    mutationKey: ['updateMerchandise', companyId],
    mutationFn: updateMerchandise,
  });
};

export { useUpdateMerchandise };
