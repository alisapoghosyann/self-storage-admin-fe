import Cookies from 'js-cookie';
import { PATH_TENANT_SEND_DOCUMENT_URL } from './path';
import { useMutation } from '@tanstack/react-query';
import { API } from '..';

interface ISentSignUrl {
  email: string;
  phoneNumber: string;
  sendingType: string;
  signUrl: string;
}

const sentSignUrl = async ({
  data,
  rentalId,
  tenantId,
}: {
  data: ISentSignUrl;
  rentalId: string;
  tenantId: string;
}) => {
  const companyId = Cookies.get('companyId');

  const result = await API.post(
    `${PATH_TENANT_SEND_DOCUMENT_URL}/${companyId}/${tenantId}/${rentalId}`,
    data,
  );
  return result;
};

const useSentSignUrl = () => {
  return useMutation({
    mutationFn: sentSignUrl,
  });
};

export { useSentSignUrl };
