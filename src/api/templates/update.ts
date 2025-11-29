import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_TEMPLATE } from './path';
import Cookies from 'js-cookie';
import { IMutationResult, UpdateTemplateData } from './interfaces';

const updateTemplate = async (
  data: UpdateTemplateData,
  templateId: number,
): Promise<IMutationResult> => {
  const companyId = Cookies.get('companyId') ?? '';

  try {
    const result: IMutationResult = await API.patch(
      `${PATH_TEMPLATE}/${companyId}/${templateId}`,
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

const useUpdateTemplate = (): UseMutationResult<
  IMutationResult,
  Error,
  { data: UpdateTemplateData; templateId: number }
> => {
  return useMutation({
    mutationKey: [PATH_TEMPLATE],
    mutationFn: ({ data, templateId }) => updateTemplate(data, templateId),
  });
};

export { useUpdateTemplate };
