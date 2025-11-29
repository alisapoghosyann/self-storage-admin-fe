import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { API } from '..';
import { PATH_LOGIN } from './path';
import { CurrencyEnum } from '@/types/data-types/currency';

interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  companyId: string;
  isAdmin: string;
  companyName: string;
  companyLogo: string;
  currency: CurrencyEnum;
}

const login = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  try {
    const result = await API.post<LoginResponse>(PATH_LOGIN, credentials);
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during login';
    throw new Error(message);
  }
};

const useLogin = (): UseMutationResult<
  LoginResponse,
  Error,
  LoginCredentials
> => {
  return useMutation({
    mutationFn: login,
  });
};

export { useLogin };
