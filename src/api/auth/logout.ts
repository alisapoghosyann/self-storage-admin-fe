import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { API } from '..';
import { PATH_LOGOUT } from './path';
import Cookies from 'js-cookie';

const logoutFn = async (): Promise<void> => {
  try {
    await API.get(PATH_LOGOUT);
    Object.keys(Cookies.get()).forEach((cookieName) => {
      Cookies.remove(cookieName, { path: '/' });
    });
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during logout';
    throw new Error(message);
  }
};

const useLogout = (): UseMutationResult<void, Error> => {
  return useMutation({
    mutationFn: logoutFn,
  });
};

export { useLogout };
