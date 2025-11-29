import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { AxiosError } from 'axios';
import { PATH_TEMPLATE } from './path';
import Cookies from 'js-cookie';
import { IChangeTemplateDefault, IMutationResult } from './interfaces';

const changeDefaultDocument = async (
  data: IChangeTemplateDefault,
  templateId: number,
): Promise<IMutationResult> => {
  const companyId = Cookies.get('companyId') ?? '';

  try {
    const result: IMutationResult = await API.patch(
      `${PATH_TEMPLATE}/${companyId || 1}/changeDefault/${templateId}`,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during defualt template changing';

    throw new Error(message);
  }
};

const useChangeDefaultTemplate = (): UseMutationResult<
  IMutationResult,
  Error,
  { data: IChangeTemplateDefault; templateId: number }
> => {
  return useMutation({
    mutationKey: [PATH_TEMPLATE],
    mutationFn: ({ data, templateId }) =>
      changeDefaultDocument(data, templateId),
  });
};

export { useChangeDefaultTemplate };
