import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { IPaymentRequest } from '@/types/data-types/query';
import Cookies from 'js-cookie';
import { PATH_STRIPE } from './path';

export interface PaymentResponse {
  status: string;
}

interface IErrorMessage {
  response: { data: { message: string } };
}

const sendPayment = async ({
  amount,
  token,
  cvvToken,
  cardNumber,
  paymentMethodType,
  cardType,
  maskedCardNumber,
  accountHolderName,
  checkNumber,
  bankAccountNumber,
  routineNumber,
  expiry,
  rentalId,
}: IPaymentRequest & { rentalId: string }): Promise<
  PaymentResponse | string
> => {
  const companyId = Cookies.get('companyId') ?? '';
  try {
    const result: PaymentResponse = await API.post(
      `${PATH_STRIPE}/${companyId}/${rentalId}`,
      {
        amount,
        token,
        cvvToken,
        cardNumber,
        paymentMethodType,
        cardType,
        maskedCardNumber,
        accountHolderName,
        checkNumber,
        bankAccountNumber,
        routineNumber,
        expiry,
      },
    );
    return result;
  } catch (error) {
    return (error as IErrorMessage).response.data.message;
  }
};

const usePayment = () => {
  return useMutation({
    mutationKey: [PATH_STRIPE],
    mutationFn: sendPayment,
  });
};

export { usePayment };
