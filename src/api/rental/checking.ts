import Cookies from 'js-cookie';
import { API } from '..';
import { PATH_RENTAL_CHECKING } from './path';
import { useMutation } from '@tanstack/react-query';
import { ICatchErrorMessage } from '@/types/data-types/data';

interface IResponseData {
  message: string;
}

const checkingRental = async ({ rentalId }: { rentalId: string }) => {
  const companyId = Cookies.get('companyId');

  try {
    const result: IResponseData = await API.get(
      `${PATH_RENTAL_CHECKING}/${companyId}/${rentalId}`,
    );
    return result;
  } catch (error) {
    return (error as ICatchErrorMessage).response.data as IResponseData;
  }
};

const useCheckingRental = () => {
  return useMutation({
    mutationKey: ['checkingRental'],
    mutationFn: ({ rentalId }: { rentalId: string }) =>
      checkingRental({ rentalId }),
  });
};

export { useCheckingRental };
