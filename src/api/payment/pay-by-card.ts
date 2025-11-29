import Cookies from 'js-cookie';
import { API } from '..';
import { ICatchErrorMessage } from '@/types/data-types/data';
import { PATH_STRIPE_PAY_BY_CARD } from './path';
import { useMutation } from '@tanstack/react-query';
import { CurrencyEnum } from '@/types/data-types/currency';

interface IPayByCard {
  rentalId: number;
  facilityId: number;
  paymentMethodId: number;
  currency: CurrencyEnum;
  amount: number;
}

const payByCard = async ({
  rentalId,
  facilityId,
  paymentMethodId,
  currency,
  amount,
}: IPayByCard) => {
  const companyId = Cookies.get('companyId');
  try {
    const result = await API.post(`${PATH_STRIPE_PAY_BY_CARD}/${companyId}`, {
      rentalId,
      facilityId,
      paymentMethodId,
      currency,
      amount: amount * 100,
      metadata: {},
      transactionType: 'Rent Payment',
    });
    return result;
  } catch (error) {
    return (error as ICatchErrorMessage).response.data.message[0];
  }
};

const usePayByCard = () => {
  return useMutation({
    mutationKey: ['payByCard'],
    mutationFn: payByCard,
  });
};

export { usePayByCard };
