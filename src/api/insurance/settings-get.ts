import Cookies from 'js-cookie';
import { PATH_INSURANCES_SETTINGS } from './path';
import { API } from '..';
import { useQuery } from '@tanstack/react-query';
import { IInsuranceSettings } from '@/types/data-types/insurance';
import { AxiosError } from 'axios';

const getInsuranceSettings = async ({
  facilityId,
}: {
  facilityId: string;
}): Promise<IInsuranceSettings> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';
    const result: IInsuranceSettings = await API.get(
      `${PATH_INSURANCES_SETTINGS}/${companyId}/${facilityId}`,
    );

    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during insurance creation';

    throw new Error(message);
  }
};

const useGetInsuranceSettings = ({ facilityId }: { facilityId: string }) => {
  return useQuery<IInsuranceSettings, Error>({
    queryKey: [PATH_INSURANCES_SETTINGS, '/get-settings'],
    queryFn: () => getInsuranceSettings({ facilityId }),
  });
};

export { useGetInsuranceSettings };
