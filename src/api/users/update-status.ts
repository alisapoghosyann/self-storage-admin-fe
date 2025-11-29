import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_USER } from './path';
import Cookies from 'js-cookie';

type UpdateUserStatusRequest = {
  id: string;
  status: 'deactivated' | 'active';
};

type UpdateUserStatusResponse = {
  id: string;
  status: 'deactivated' | 'active';
};

const updateUserStatus = async (
  data: UpdateUserStatusRequest,
): Promise<UpdateUserStatusResponse> => {
  const { id, status } = data;
  const companyId = Cookies.get('companyId') ?? '';

  try {
    const result: UpdateUserStatusResponse = await API.patch(
      `${PATH_USER}/${id}/${companyId}/status`,
      { status },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong while updating the user status';

    throw new Error(message);
  }
};

const useUpdateUserStatus = (): UseMutationResult<
  UpdateUserStatusResponse,
  Error,
  UpdateUserStatusRequest
> => {
  return useMutation({
    mutationKey: [`${PATH_USER}/status`],
    mutationFn: updateUserStatus,
  });
};

export { useUpdateUserStatus };
