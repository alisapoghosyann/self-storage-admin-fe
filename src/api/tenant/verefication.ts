import { API } from '..';
import Cookies from 'js-cookie';
import { AxiosError } from 'axios';
import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { PATH_TENANT_VERIFY } from './path';
import {
  IDataForVerefication,
  IResponseVereficationDocumentData,
} from '@/types/data-types/reservations';

const checkTenantVerefication = async ({
  verificationType,
  dateOfBirth,
  documents,
  documentsToRemove,
  isForNextStep,
  tenantId,
  facilityIds,
}: IDataForVerefication): Promise<IResponseVereficationDocumentData> => {
  try {
    const companyId = Cookies.get('companyId') ?? '';
    const formData = new FormData();
    formData.append('verificationType', verificationType);
    if (dateOfBirth) {
      formData.append('dateOfBirth', new Date(dateOfBirth).toISOString());
    }
    if (documents) {
      documents.forEach((document) => {
        formData.append('documents', document);
      });
    }
    if (documentsToRemove) {
      documentsToRemove.forEach((number) => {
        formData.append('documentsToRemove', String(number));
      });
    }
    formData.append('isForNextStep', String(isForNextStep));

    const result: IResponseVereficationDocumentData = await API.post(
      `${PATH_TENANT_VERIFY}/${companyId}/${tenantId}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        params: {
          facilityIds,
        },
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message || 'Something went wrong';
    throw new Error(message);
  }
};

const useCheckTenantVerefication = (): UseMutationResult<
  IResponseVereficationDocumentData,
  Error,
  IDataForVerefication
> => {
  return useMutation({
    mutationKey: ['reservation'],
    mutationFn: checkTenantVerefication,
  });
};

export { useCheckTenantVerefication };
