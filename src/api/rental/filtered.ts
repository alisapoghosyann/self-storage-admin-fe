import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_RENTAL_FILTERED } from './path';
import { IRental } from '@/types/data-types/rental';
import useGetAllParams, { IParams } from '@/hooks/useGetAllParams';

const findRental = async ({
  filters,
  minPrice,
  maxPrice,
  unitSize,
  search,
  facility,
}: IParams & {
  facility: string;
}) => {
  const companyId = Cookies.get('companyId') ?? '';
  const result: IRental[] = await API.get(
    `${PATH_RENTAL_FILTERED}/${companyId}`,
    {
      name: search,
      facilityIds: facility,
      unitSize,
      maxPrice,
      minPrice,
      filters,
    },
  );
  return result;
};

const useFindRentals = ({
  facility,
  name,
}: {
  facility: string;
  name?: string | null;
}) => {
  const { minPrice, maxPrice, unitSize, filters } = useGetAllParams({
    getFacilities: false,
    customParams: true,
  });

  return useQuery({
    queryKey: [
      'rentals',
      minPrice,
      maxPrice,
      unitSize,
      filters,
      facility,
      name,
    ],
    queryFn: () =>
      findRental({
        minPrice,
        maxPrice,
        unitSize,
        filters,
        facility,
        search: name,
      }),
  });
};

export { useFindRentals };
