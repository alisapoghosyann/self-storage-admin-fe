import { API } from '..';
import Cookies from 'js-cookie';
import { AxiosError } from 'axios';
import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { PATH_TENANT_SENDURL } from './path';

interface IModalVerificationData {
  tenantId: string;
  email: string;
  phoneNumber: string;
  sendingType: string;
}

const checkTenantModalVerefication = async ({
  tenantId,
  email,
  phoneNumber,
  sendingType,
}: IModalVerificationData): Promise<void> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';

    const formData = new FormData();
    formData.append('email', email);
    formData.append('phoneNumber', phoneNumber);
    formData.append('sendingType', sendingType);

    await API.post(`${PATH_TENANT_SENDURL}/${companyId}/${tenantId}`, formData);
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message || 'Something went wrong';

    throw new Error(message);
  }
};

const useCheckTenantModalManualVerefication = (): UseMutationResult<
  void,
  Error,
  IModalVerificationData
> => {
  return useMutation({
    mutationKey: ['reservation/modal/manual/verification'],
    mutationFn: checkTenantModalVerefication,
  });
};

export { useCheckTenantModalManualVerefication };
