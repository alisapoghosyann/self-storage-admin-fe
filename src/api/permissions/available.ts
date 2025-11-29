import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { buildQueryString } from '@/helpers/query-string';
import Cookies from 'js-cookie';

const getAvailablePermissions = async ({
  facility,
}: {
  facility: string[];
}): Promise<string[]> => {
  const query = buildQueryString({ facility });
  const result: string[] = await API.get(
    `/permissions/available/undefined?${query}`,
  );
  return [...result, 'Dashboard'];
};

const useAvailablePermissions = ({ facility }: { facility: string[] }) => {
  const isAdmin = Cookies.get('isAdmin') === 'true';

  return useQuery<string[], Error>({
    queryKey: ['availablePermissions', facility],
    queryFn: () => getAvailablePermissions({ facility }),
    enabled: !isAdmin && !!facility?.length,
  });
};

export { useAvailablePermissions };
