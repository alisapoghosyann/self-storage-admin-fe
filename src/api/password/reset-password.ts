import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_RESET } from './path';
import { ResetPasswordRequest } from '@/types/data-types/users';

const resetPassword = async (
  data: ResetPasswordRequest & { resetHash: string },
): Promise<void> => {
  const { resetHash, ...payload } = data;
  try {
    await API.post(PATH_RESET + resetHash, payload);
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during password reset request';

    throw new Error(message);
  }
};

const useResetPassword = (): UseMutationResult<
  void,
  Error,
  ResetPasswordRequest
> => {
  return useMutation({
    mutationKey: [PATH_RESET],
    mutationFn: resetPassword,
  });
};

export { useResetPassword };
