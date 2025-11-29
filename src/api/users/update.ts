import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_USER } from './path';
import { CreateUserRequestBody } from '@/types/data-types/users';
import Cookies from 'js-cookie';

interface UpdateUserRequest {
  id: string;
  data: CreateUserRequestBody;
}

const updateUser = async ({
  id,
  data,
}: UpdateUserRequest): Promise<CreateUserRequestBody> => {
  const companyId = Cookies.get('companyId') ?? '';
  try {
    const result: CreateUserRequestBody = await API.patch(
      `${PATH_USER}/${companyId}/${id}`,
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
      'Something went wrong during user update';

    throw new Error(message);
  }
};

const useUpdateUser = (): UseMutationResult<
  CreateUserRequestBody,
  Error,
  UpdateUserRequest
> => {
  return useMutation({
    mutationKey: [PATH_USER],
    mutationFn: updateUser,
  });
};

export { useUpdateUser };
