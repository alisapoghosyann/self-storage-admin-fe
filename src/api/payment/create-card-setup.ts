import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_STRIPE_CREATE } from './path';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';

interface ICreateCardSetup {
  email: string;
  websiteId: number;
}
interface ICreateCardSetupResponse {
  clientSecret: string;
  customerId: string;
}

const createCardSetup = async ({ email, websiteId }: ICreateCardSetup) => {
  try {
    const result: ICreateCardSetupResponse = await API.post(
      PATH_STRIPE_CREATE,
      {
        email,
        websiteId,
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong while creating the Stripe card setup.';
    toast.error(message);
  }
};

const useCreateCardSetup = () => {
  return useMutation({
    mutationKey: ['create-card-setup'],
    mutationFn: createCardSetup,
  });
};

export { useCreateCardSetup };
