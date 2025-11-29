import Cookies from 'js-cookie';
import { PATH_INSURANCES_SETTINGS } from './path';
import { API } from '..';
import { useMutation } from '@tanstack/react-query';
import { IReqInsuranceSettings } from '@/types/data-types/insurance';
import { AxiosError } from 'axios';

const updateInsuranceSettings = async ({
  data,
  facilityId,
}: {
  data: IReqInsuranceSettings;
  facilityId: string;
}): Promise<void> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const reqData = {
      externalInsurance: data.externalInsurance,
      declineInsurance: data.declineInsurance,
    };

    await API.patch(
      `${PATH_INSURANCES_SETTINGS}/${companyId}/${facilityId}`,
      reqData,
    );
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during insurance update';

    throw new Error(message);
  }
};

const useUpdateInsuranceSettings = () => {
  return useMutation({
    mutationKey: [PATH_INSURANCES_SETTINGS, '/change-settings'],
    mutationFn: ({
      data,
      facilityId,
    }: {
      data: IReqInsuranceSettings;
      facilityId: string;
    }) => updateInsuranceSettings({ data, facilityId }),
  });
};

export { useUpdateInsuranceSettings };
