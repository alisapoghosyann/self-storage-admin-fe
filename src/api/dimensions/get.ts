import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_DIMENSIONS } from './path';
import { Dimension, DimensionValues } from '@/types/data-types/dimensions';
import Cookies from 'js-cookie';

const getDimensionById = async ({
  id,
}: {
  id?: string;
}): Promise<DimensionValues> => {
  const companyId = Cookies.get('companyId') ?? '';

  const dimensionData: Dimension = await API.get(
    `${PATH_DIMENSIONS}/${companyId}/${id}`,
  );
  return {
    length: dimensionData.x || 0,
    width: dimensionData.y,
    height: dimensionData.z,
    facilityIds: dimensionData?.facilityList?.map((elem) => ({
      label: elem?.name || '',
      value: elem?.id || 0,
    })),
  };
};

const useGetDimensions = ({ id }: { id: string }) => {
  return useQuery<DimensionValues, Error>({
    queryKey: [PATH_DIMENSIONS, id],
    queryFn: () => getDimensionById({ id }),
    enabled: !!id,
  });
};

export { useGetDimensions, getDimensionById };
