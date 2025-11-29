import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { RESEND_TOKEN } from './path';

interface ResendTokenRequest {
  email: string;
}

const resendToken = async (data: ResendTokenRequest): Promise<void> => {
  try {
    await API.post(RESEND_TOKEN, data);
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during password reset request';

    throw new Error(message);
  }
};

const useResendToken = (): UseMutationResult<
  void,
  Error,
  ResendTokenRequest
> => {
  return useMutation({
    mutationKey: [RESEND_TOKEN],
    mutationFn: resendToken,
  });
};

export { useResendToken };
