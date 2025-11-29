import { API } from '..';
import { AxiosError } from 'axios';
import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { PATH_STRIPE_SENDURL } from './path';
import { IModalVerificationData } from '@/types/data-types/reservations';

const checkTenantModalVerefication = async ({
  email,
  phoneNumber,
  sendingType,
  verificationUrl,
  fullName,
}: IModalVerificationData): Promise<void> => {
  if (sendingType == 'email' && !email) return;
  if (sendingType == 'phoneNumber' && !phoneNumber) return;

  try {
    const formData = new FormData();
    if (sendingType == 'email') {
      formData.append('email', email as string);
    } else if (sendingType == 'phoneNumber') {
      formData.append('phoneNumber', phoneNumber as string);
    }
    formData.append('sendingType', sendingType);
    formData.append('verificationUrl', verificationUrl);
    formData.append('fullName', fullName);

    await API.post(PATH_STRIPE_SENDURL, formData);
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message || 'Something went wrong';

    throw new Error(message);
  }
};

const useCheckTenantModalAutomatedVerefication = (): UseMutationResult<
  void,
  Error,
  IModalVerificationData
> => {
  return useMutation({
    mutationKey: ['reservation/modal/automated/verification'],
    mutationFn: checkTenantModalVerefication,
  });
};

export { useCheckTenantModalAutomatedVerefication };
