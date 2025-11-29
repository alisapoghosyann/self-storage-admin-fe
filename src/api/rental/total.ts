import { useQuery } from '@tanstack/react-query';
import { PATH_RENTAL_TOTAL } from './path';
import Cookies from 'js-cookie';
import { API } from '..';
import { IPackageType, IRentalTotal } from '@/types/data-types/rental';
import { IMerchandiseBoxes } from '@/types/data-types/merchandise';

const getTotalOfRental = async ({
  rentalId,
  setTotal,
}: {
  rentalId: number;
  setTotal?: (total: number) => void;
}): Promise<IRentalTotal> => {
  const companyId = Cookies.get('companyId');
  const result: IRentalTotal = await API.get(
    `${PATH_RENTAL_TOTAL}/${companyId}/${rentalId}`,
  );
  if (setTotal) setTotal(result.total);
  return result;
};

const useGetTotalOfRental = ({
  rentalId,
  merchandises,
  insuranceProvider,
  insuranceTier,
  packageType,
  moveInDate,
  setTotal,
}: {
  rentalId: number;
  merchandises?: IMerchandiseBoxes;
  insuranceProvider?: string;
  insuranceTier?: number;
  packageType?: IPackageType;
  moveInDate?: string;
  setTotal?: (total: number) => void;
}) => {
  return useQuery({
    queryKey: [
      'rental-total',
      rentalId,
      merchandises,
      insuranceProvider,
      insuranceTier,
      packageType,
      moveInDate,
    ],
    queryFn: () => getTotalOfRental({ rentalId, setTotal }),
  });
};

export { useGetTotalOfRental };
