import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_FACILITIES } from './path';
import Cookies from 'js-cookie';
import { IWorkingHours } from './create';
import { RequestFacilityValues } from '@/types/data-types/facilities';

export interface UpdateFacilityRequest {
  facilityId: string;
  data: RequestFacilityValues;
}
export interface FacilityData {
  name: string;
  address: {
    country?: string | null;
    state?: string | null;
    city?: string | null;
    streetAddress: string;
    postalCode?: string | null;
  };
  social: {
    name: string;
    url: string;
  }[];
  hours: IWorkingHours[];
}

const companyId = Cookies.get('companyId') ?? '';

const updateFacility = async ({
  facilityId,
  data,
}: UpdateFacilityRequest): Promise<FacilityData> => {
  try {
    const result: FacilityData = await API.patch(
      `${PATH_FACILITIES}/${companyId}/${facilityId}`,
      data,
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
      'Something went wrong during facility update';
    throw new Error(message);
  }
};

const useUpdateFacility = (): UseMutationResult<
  FacilityData,
  Error,
  UpdateFacilityRequest
> => {
  return useMutation({
    mutationKey: [PATH_FACILITIES],
    mutationFn: updateFacility,
  });
};

export { useUpdateFacility };
