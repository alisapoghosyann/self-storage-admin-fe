import { useMutation } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FACILITIES } from './path';

const getAddresses = async ({ searchQuery }: { searchQuery?: string }) => {
  const result = await API.get(
    `${PATH_FACILITIES}/autocomplete/?query=${searchQuery}`,
  );
  return result;
};

const useAddresses = () => {
  return useMutation({
    mutationFn: (searchQuery: string) => getAddresses({ searchQuery }),
  });
};

export { useAddresses };
