import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_FACILITIES_EDIT } from './path';
import Cookies from 'js-cookie';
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
}

export interface EditFacilityRequest {
  id: string;
  data: FacilityData;
}
const companyId = Cookies.get('companyId') ?? '';

const editFacilities = async ({
  id,
  data,
}: EditFacilityRequest): Promise<FacilityData> => {
  try {
    const result: FacilityData = await API.put(
      `${PATH_FACILITIES_EDIT}/${companyId}/${id}`,
      data,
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

const useEditFacilities = (): UseMutationResult<
  FacilityData,
  Error,
  EditFacilityRequest
> => {
  const companyId = Cookies.get('companyId') ?? '';
  return useMutation({
    mutationKey: [PATH_FACILITIES_EDIT, companyId],
    mutationFn: editFacilities,
  });
};

export { useEditFacilities };
