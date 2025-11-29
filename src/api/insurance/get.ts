import { Insurance, FormValuesInsurance } from '@/types/data-types/insurance';
import { FacilityIds } from '@/types/data-types/pricing-groups';
import Cookies from 'js-cookie';
import { API } from '..';
import { PATH_INSURANCES } from './path';
import { useQuery } from '@tanstack/react-query';

const getInsuranceById = async ({
  id,
}: {
  id?: string;
}): Promise<FormValuesInsurance> => {
  const companyId = Cookies.get('companyId') ?? '';

  const insuranceData: Insurance = await API.get(
    `${PATH_INSURANCES}/${companyId}/${id}`,
  );

  const facilityIds: FacilityIds[] =
    insuranceData.facilityInsuranceCompanies.map((company) => ({
      label: company.facility?.name || '',
      value: company.facility?.id || 0,
    }));

  return {
    facilityIds,
    name: insuranceData.name,
    tiers: insuranceData.insuranceCompanyTiers,
  };
};

const useGetInsurance = ({ id }: { id: string }) => {
  return useQuery<FormValuesInsurance, Error>({
    queryKey: [PATH_INSURANCES, id],
    queryFn: () => getInsuranceById({ id }),
    enabled: !!id,
  });
};

export { useGetInsurance, getInsuranceById };
