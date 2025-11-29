import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_COMPANY_SETTINGS } from './path';
import Cookies from 'js-cookie';

export interface CompanySettingsResponse {
  name: string;
  logo: string | null;
}

const getCompanySettings = async (): Promise<CompanySettingsResponse> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: CompanySettingsResponse = await API.get(
    `${PATH_COMPANY_SETTINGS}/${companyId}`,
  );
  return result;
};

const getCompanyImage = async () => {
  const { logo: companyLogo, name: companyName } = await getCompanySettings();
  if (companyLogo) localStorage.setItem('logo', companyLogo);
  return {
    companyName,
    companyLogo,
  };
};

const useCompanySettings = () => {
  return useQuery({
    queryKey: ['companySettings'],
    queryFn: getCompanyImage,
  });
};

export { useCompanySettings };
