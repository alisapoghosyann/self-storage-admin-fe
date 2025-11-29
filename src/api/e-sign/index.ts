import { useQuery } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { API } from '..';
import { PATH_ESIGN } from './path';
import { IESignResponse } from '@/types/data-types/e-sign';

const getSignature = async ({ rentalId }: { rentalId: number }) => {
  const companyId = Cookies.get('companyId');

  const result: IESignResponse = await API.get(
    `${PATH_ESIGN}/${companyId}/${rentalId}`,
  );
  return result;
};

const useGetSignature = ({ rentalId }: { rentalId: number }) =>
  useQuery({
    queryKey: ['signature', rentalId],
    queryFn: () => getSignature({ rentalId }),
    refetchInterval: 30000,
  });

export { useGetSignature };
