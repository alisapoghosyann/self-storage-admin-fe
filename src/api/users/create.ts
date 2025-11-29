import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_USERS_CREATE } from './path';
import { CreateUserRequestBody } from '@/types/data-types/users';

interface CreateUserRequest {
  data: CreateUserRequestBody;
  facilityIds: number | number[];
}

const createUser = async ({
  data,
  facilityIds,
}: CreateUserRequest): Promise<CreateUserRequestBody> => {
  try {
    const result: CreateUserRequestBody = await API.post(
      `${PATH_USERS_CREATE}`,
      data,
      { params: { facilityIds: facilityIds } },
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

const useCreateUser = (): UseMutationResult<
  CreateUserRequestBody,
  Error,
  CreateUserRequest
> => {
  return useMutation({
    mutationKey: [PATH_USERS_CREATE],
    mutationFn: createUser,
  });
};

export { useCreateUser };
