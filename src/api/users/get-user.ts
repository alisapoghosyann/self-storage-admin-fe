import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_USER } from './path';
import { User } from '@/types/data-types/users';
import Cookies from 'js-cookie';

const getUserById = async ({
  id,
  self,
}: {
  id?: string;
  self?: boolean;
}): Promise<User> => {
  if (!!!id && !self) return {} as User;
  const companyId = Cookies.get('companyId') ?? '';

  const result: User = await API.get(`${PATH_USER}/${id}/${companyId}`);
  return result;
};

const useGetUsers = ({
  id,
  self,
  select,
  enable,
}: {
  id?: string;
  self?: boolean;
  select?: (data: User) => void;
  enable?: boolean;
}) => {
  return useQuery<User, Error>({
    queryKey: [PATH_USER, id],
    queryFn: async () => {
      const data = await getUserById({ id, self });
      if (self) {
        Cookies.set(
          'userData',
          JSON.stringify({
            firstName: data.firstName,
            lastName: data.lastName,
            profilePicture: data.profilePicture,
            email: data.email,
          }),
        );
      }

      if (select) select(data);
      return data;
    },
    staleTime: 0,
    enabled: self && !enable ? false : true,
  });
};

export { useGetUsers, getUserById };
