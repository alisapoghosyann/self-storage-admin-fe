import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_MERCHANDISE } from './path';
import { IFormData } from '@/types/data-types/merchandise';

const getMerchandiseById = async (
  merchandiseId: string,
  facilityIds?: number[],
) => {
  const companyId = Cookies.get('companyId') ?? '';
  const result: IFormData = await API.get(
    `${PATH_MERCHANDISE}/${companyId}/${merchandiseId}`,
    {
      params: {
        facilityIds,
      },
    },
  );
  return result;
};

export const useMerchandiseById = ({
  merchandiseId,
  facilityIds,
}: {
  merchandiseId: string;
  facilityIds?: number[];
}) => {
  return useQuery({
    queryKey: ['merchandise', merchandiseId, facilityIds],
    queryFn: async () => {
      const data = await getMerchandiseById(merchandiseId, facilityIds);
      const facilityNamesList = data.facilityMerchandises.map(
        (item) => item?.facilityName,
      );
      const prices = data.facilityMerchandises.map((item) => {
        return {
          price: item.price,
          inventory: item.inventory,
        };
      });

      return {
        ...data,
        facilityNames: facilityNamesList,
        prices,
        currentStep: null,
      };
    },
    enabled: !!merchandiseId,
  });
};
