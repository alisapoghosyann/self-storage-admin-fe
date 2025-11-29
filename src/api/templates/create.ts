import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_TEMPLATE } from './path';
import Cookies from 'js-cookie';
import { CreateTemplateData, IMutationResult } from './interfaces';

const createDocumentTemplate = async (
  data: CreateTemplateData,
): Promise<IMutationResult> => {
  const companyId = Cookies.get('companyId') ?? '';

  try {
    const result: IMutationResult = await API.post(
      `${PATH_TEMPLATE}/${companyId || 1}`,
      data,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during facility creation';

    throw new Error(message);
  }
};

const useCreateTemplate = (): UseMutationResult<
  IMutationResult,
  Error,
  CreateTemplateData
> => {
  return useMutation({
    mutationKey: [PATH_TEMPLATE],
    mutationFn: createDocumentTemplate,
  });
};

export { useCreateTemplate };
