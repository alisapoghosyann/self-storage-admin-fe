import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { API } from '..';
import { PATH_COMPANY_SETTINGS } from './path';
import Cookies from 'js-cookie';
import { CompanySettingsResponse } from '.';
import { toast } from 'react-toastify';

interface CompanySettingsRequest {
  name: string;
  companyImage?: File[] | string;
}

const editCompanySettings = async (
  payload: CompanySettingsRequest,
): Promise<CompanySettingsResponse> => {
  const companyId = Cookies.get('companyId') ?? '';
  const formData = new FormData();
  formData.append('name', payload.name);
  formData.append(
    'companyImage',
    payload.companyImage ? payload.companyImage[0] : '',
  );
  formData.append('removeCompanyLogo', `${!!payload.companyImage?.length}`);
  const result: CompanySettingsResponse = await API.patch(
    `${PATH_COMPANY_SETTINGS}/${companyId}`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );
  toast.success('Company profile updated successfully');
  if (result.logo) {
    localStorage.setItem('logo', result.logo);
  }
  return result;
};

const useCompanySettingsEdit = (): UseMutationResult<
  CompanySettingsResponse,
  Error,
  CompanySettingsRequest
> => {
  const companyId = Cookies.get('companyId') ?? '';
  return useMutation({
    mutationKey: [PATH_COMPANY_SETTINGS, companyId],
    mutationFn: editCompanySettings,
  });
};

export { useCompanySettingsEdit };
