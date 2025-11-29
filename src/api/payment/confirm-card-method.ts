import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_STRIPE_CONFIRM } from './path';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { PaymentMethod } from '@stripe/stripe-js';
import { useMutation } from '@tanstack/react-query';

interface IConfirmCardMethod {
  tenantId: string;
  stripeCustomerId: string;
  stripePaymentMethodId: PaymentMethod | string | undefined | null;
}

const confirmCardMethod = async ({
  tenantId,
  stripeCustomerId,
  stripePaymentMethodId,
}: IConfirmCardMethod) => {
  const companyId = Cookies.get('companyId');
  try {
    const result = await API.post(`${PATH_STRIPE_CONFIRM}/${companyId}`, {
      tenantId,
      stripeCustomerId,
      stripePaymentMethodId,
    });
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong while creating the Stripe card setup.';
    toast.error(message);
  }
};

const useConfirmCardMethod = () => {
  return useMutation({
    mutationKey: ['confirm-card-method'],
    mutationFn: confirmCardMethod,
  });
};

export { useConfirmCardMethod };
