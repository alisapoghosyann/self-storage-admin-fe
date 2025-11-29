import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PACKAGES } from './path';
import { Package, FormData } from '@/types/data-types/packages';
import { transformData } from '@/helpers/transform-data';
import Cookies from 'js-cookie';

const getPackageById = async ({ id }: { id?: string }): Promise<FormData> => {
  const companyId = Cookies.get('companyId') ?? '';

  const packageData: Package = await API.get(
    `${PATH_PACKAGES}/${companyId}/${id}`,
  );
  const transformedData = transformData(packageData);
  return transformedData;
};

const useGetPackages = ({ id }: { id: string }) => {
  return useQuery<FormData, Error>({
    queryKey: [PATH_PACKAGES, id],
    queryFn: () => getPackageById({ id }),
    enabled: !!id,
  });
};

export { useGetPackages };
