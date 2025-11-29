import {
  IUnitPriceRequest,
  IUnitPriceResponse,
} from '@/types/data-types/rental';
import { API } from '..';
import { PATH_RENTAL_UNIT_PRICE } from './path';
import Cookies from 'js-cookie';
import { useQuery } from '@tanstack/react-query';

const getUnitPrice = async (data: IUnitPriceRequest) => {
  const companyId = Cookies.get('companyId');
  const result: IUnitPriceResponse = await API.post(
    `${PATH_RENTAL_UNIT_PRICE}/${companyId}`,
    data,
  );

  return result;
};

const useUnitPrice = ({
  rentalId,
  moveInDate,
  packageTypeId,
}: IUnitPriceRequest) => {
  return useQuery({
    queryKey: ['getUnitPrice', moveInDate, packageTypeId],
    queryFn: () => getUnitPrice({ rentalId, moveInDate, packageTypeId }),
    enabled: !!moveInDate && !!packageTypeId,
  });
};

export { useUnitPrice };
