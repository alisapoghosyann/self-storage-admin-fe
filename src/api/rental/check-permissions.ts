import Cookies from 'js-cookie';
import { API } from '..';
import { PATH_CHECK_PERMISSIONS } from '../permissions/path';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { ICatchErrorMessage } from '@/types/data-types/data';

const checkPermissions = async ({ facilityId }: { facilityId: number }) => {
  const companyId = Cookies.get('companyId');
  try {
    const result = await API.get(
      `${PATH_CHECK_PERMISSIONS}/${companyId}/${facilityId}`,
    );
    return result;
  } catch (error) {
    toast.error((error as ICatchErrorMessage).response.data.message);
  }
};

const useCheckPermissionsForRental = () => {
  return useMutation({
    mutationKey: ['checkPermissions'],
    mutationFn: ({ facilityId }: { facilityId: number }) =>
      checkPermissions({ facilityId }),
  });
};

export { useCheckPermissionsForRental };
