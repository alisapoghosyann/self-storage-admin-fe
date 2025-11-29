import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_USER } from './path';
import { User } from '@/types/data-types/users';

const getUserByEmail = async ({ email }: { email?: string }) => {
  const companyId = Cookies.get('companyId') ?? '';
  const tenantData = await API.get<User>(
    `${PATH_USER}/checkEmail/${companyId}/?email=${email}`,
  );
  return tenantData;
};

export { getUserByEmail };
