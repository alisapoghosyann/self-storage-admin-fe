import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';

interface ICancelRental {
  rental: number;
  taxes: number;
  merchandises: {
    id: number;
    amount: number;
  }[];
  fees: {
    id: number;
    amount: number;
  }[];
  insurance: {
    amount: number;
  }[];
}

const cancelRental = async ({ data }: { data: ICancelRental }) => {
  const companyId = Cookies.get('companyId');

  const result = await API.post(`${companyId}`, data);

  return result;
};

const useCancelRental = () => {
  return useMutation({
    mutationFn: (data: ICancelRental) => cancelRental({ data }),
  });
};

export { useCancelRental };
