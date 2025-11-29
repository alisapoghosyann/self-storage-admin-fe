import {
  IDataForVerefication,
  IResponseVereficationDocumentData,
} from '@/types/data-types/reservations';
import { UseMutateAsyncFunction } from '@tanstack/react-query';

interface ICheckVerefication {
  tenantId: string;
  verificationType: string;
  dateOfBirth?: Date | null;
  verificationDocument?: File[] | null;
  documentsToRemove?: number[];
  isForNextStep?: boolean;
}

export const handleSendVerefication = async ({
  checkVerefication,
  values,
  isForNextStep,
  facilityIds,
}: {
  checkVerefication: UseMutateAsyncFunction<
    IResponseVereficationDocumentData,
    Error,
    IDataForVerefication,
    unknown
  >;
  values: ICheckVerefication;
  isForNextStep: boolean;
  facilityIds: number;
}): Promise<IResponseVereficationDocumentData | undefined> => {
  const requestData = {
    tenantId: values.tenantId,
    verificationType: values.verificationType,
    dateOfBirth: values.dateOfBirth ? values.dateOfBirth : null,
    documents: values.verificationDocument?.length
      ? values.verificationDocument
      : null,
    documentsToRemove: values.documentsToRemove?.length
      ? values.documentsToRemove
      : null,
  };

  const filteredData = Object.fromEntries(
    Object.entries(requestData).filter(([_, value]) => {
      if (typeof value === 'string') {
        return value !== '';
      } else if (Array.isArray(value)) {
        return value.length > 0;
      }
      return value != null;
    }),
  );

  const dataLength = Object.keys(filteredData).length;
  if (dataLength < 3) return;

  const finalData = {
    tenantId: filteredData.tenantId as string,
    verificationType: filteredData.verificationType as string,
    dateOfBirth: filteredData.dateOfBirth
      ? (filteredData.dateOfBirth as Date)
      : null,
    documents: filteredData.documents
      ? (filteredData.documents as File[])
      : null,
    documentsToRemove: filteredData.documentsToRemove
      ? (filteredData.documentsToRemove as number[])
      : null,
    isForNextStep,
    facilityIds,
  };
  try {
    const data = await checkVerefication(finalData);
    return data;
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error));
  }
};
