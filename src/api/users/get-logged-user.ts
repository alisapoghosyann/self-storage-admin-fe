import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_USER } from './path';
import { User } from '@/types/data-types/users';

const getLoggedUser = async (): Promise<User> => {
  const result: User = await API.get(PATH_USER);
  return result;
};

const useGetLoggedUser = () => {
  return useQuery<User, Error>({
    queryKey: [PATH_USER],
    queryFn: () => getLoggedUser(),
  });
};

export { useGetLoggedUser, getLoggedUser };
