import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_FACILITIES_CREATE } from './path';
import Cookies from 'js-cookie';
import { RequestFacilityValues } from '@/types/data-types/facilities';
import { PhoneNumber } from '@/types/data-types/phone-number';

export interface IWorkingHours {
  weekday: NonNullable<'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN'>;
  to: string;
  from: string;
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
  facilityLogo?: File | null | undefined;
  websiteLogo?: File | null | undefined;
  phoneNumbers?: PhoneNumber[];
}

export interface CreateFacilityRequest {
  data: RequestFacilityValues;
}
const companyId = Cookies.get('companyId') ?? '';
const createFacilities = async ({
  data,
}: {
  data: RequestFacilityValues;
}): Promise<FacilityData> => {
  try {
    const result: FacilityData = await API.post(
      `${PATH_FACILITIES_CREATE}/${companyId}`,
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
      'Something went wrong during facility creation';

    throw new Error(message);
  }
};

const useCreateFacilities = (): UseMutationResult<
  FacilityData,
  Error,
  CreateFacilityRequest
> => {
  return useMutation({
    mutationKey: [PATH_FACILITIES_CREATE],
    mutationFn: createFacilities,
  });
};

export { useCreateFacilities };
