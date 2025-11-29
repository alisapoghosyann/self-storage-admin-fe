import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_WEBSITE } from './path';
import Cookies from 'js-cookie';
import { IWebsitesResponseItem } from '@/types/data-types/website';

const getWebsiteById = async ({
  id,
}: {
  id?: number;
}): Promise<IWebsitesResponseItem> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: IWebsitesResponseItem = await API.get(
    `${PATH_WEBSITE}/${companyId}/${id}`,
  );

  result.facilityIds = result.facilityWebsites.map((item) => ({
    value: item.facility.id,
    label: item.facility.name,
  }));

  return result;
};

const useGetWebsiteById = ({ id }: { id: number }) => {
  return useQuery<IWebsitesResponseItem, Error>({
    queryKey: [PATH_WEBSITE, id],
    queryFn: () => getWebsiteById({ id }),
    enabled: !!id,
  });
};

export { useGetWebsiteById, getWebsiteById };
