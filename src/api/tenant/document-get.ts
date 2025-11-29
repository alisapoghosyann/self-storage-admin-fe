import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { API } from '..';
import { PATH_TENANT_VERIFY } from './path';
import Cookies from 'js-cookie';
import { IVereficationDocument } from '@/types/data-types/reservations';

interface DocumentGetParams {
  tenantId: string;
  facilityIds: number;
}

interface ResponseData {
  verificationType: string;
  automatedVerificationId: string | null;
  dateOfBirth: Date;
  documents: IVereficationDocument[];
}

const documentGet = async ({
  tenantId,
  facilityIds,
}: DocumentGetParams): Promise<ResponseData> => {
  const companyId = Cookies.get('companyId');
  try {
    const result: ResponseData = await API.get(
      `${PATH_TENANT_VERIFY}/${companyId}/${tenantId}`,
      { facilityIds },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong while fetching documents';
    throw new Error(message);
  }
};

const useGetDocuments = ({
  tenantId,
  facilityIds,
  getDocumentData,
}: {
  tenantId: string;
  facilityIds: number;
  getDocumentData: (data: ResponseData) => void;
}): UseQueryResult<ResponseData, Error> => {
  return useQuery({
    queryKey: ['documents', tenantId],
    queryFn: async () => {
      const data = await documentGet({ tenantId, facilityIds });
      getDocumentData(data);
      return data;
    },
    refetchInterval: 30000,
    enabled: !!tenantId,
  });
};

export { useGetDocuments };
