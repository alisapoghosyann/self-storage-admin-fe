import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_FORGOT } from './path';

interface ForgotPasswordRequest {
  email: string;
}

const forgotPassword = async (data: ForgotPasswordRequest): Promise<void> => {
  try {
    await API.post(PATH_FORGOT, data);
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during password reset request';

    throw new Error(message);
  }
};

const useForgotPassword = (): UseMutationResult<
  void,
  Error,
  ForgotPasswordRequest
> => {
  return useMutation({
    mutationKey: [PATH_FORGOT],
    mutationFn: forgotPassword,
  });
};

export { useForgotPassword };
