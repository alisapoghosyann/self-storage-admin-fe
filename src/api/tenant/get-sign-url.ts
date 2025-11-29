import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_TENANT_GET_DOCUMENT_URL } from './path';
import { useMutation } from '@tanstack/react-query';
import { IGetSignUrl } from '@/types/data-types/tenant';
import { ICatchErrorMessage } from '@/types/data-types/data';

const getDocumentsURl = async ({
  tenantId,
  rentalId,
}: {
  tenantId: number;
  rentalId: number;
}) => {
  const companyId = Cookies.get('companyId');

  try {
    const result: IGetSignUrl = await API.get(
      `${PATH_TENANT_GET_DOCUMENT_URL}/${companyId}/${tenantId}/${rentalId}`,
    );
    return result;
  } catch (error) {
    return (error as ICatchErrorMessage).response.data.message as string;
  }
};

const useGetDocumentsURl = () => {
  return useMutation({
    mutationKey: ['signUrl'],
    mutationFn: ({
      tenantId,
      rentalId,
    }: {
      tenantId: number;
      rentalId: number;
    }) => getDocumentsURl({ tenantId, rentalId }),
  });
};

export { useGetDocumentsURl };
