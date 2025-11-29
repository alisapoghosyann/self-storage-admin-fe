import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_REGISTER } from './path';
import { ResetPasswordRequest, UserFormValues } from '@/types/data-types/users';

const registerUser = async (
  data: ResetPasswordRequest & { resetHash: string },
): Promise<UserFormValues> => {
  const { resetHash, ...payload } = data;

  try {
    const result: UserFormValues = await API.post(
      `${PATH_REGISTER}?hash=${resetHash}`,
      payload,
    );

    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during user creation';

    throw new Error(message);
  }
};

const useRegisterUser = (): UseMutationResult<
  UserFormValues,
  Error,
  ResetPasswordRequest
> => {
  return useMutation({
    mutationKey: [PATH_REGISTER],
    mutationFn: registerUser,
  });
};

export { useRegisterUser };
