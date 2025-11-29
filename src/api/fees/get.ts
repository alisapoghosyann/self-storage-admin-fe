import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FEES } from './path';
import Cookies from 'js-cookie';
import { Fee, FeeData } from '@/types/data-types/fees';

const getFeeById = async ({ id }: { id?: string }): Promise<FeeData> => {
  const companyId = Cookies.get('companyId') ?? '';

  const feeData: Fee = await API.get(`${PATH_FEES}/${companyId}/${id}`);

  return {
    name: feeData.name,
    description: feeData.description,
    amount: feeData.amount,
    category: feeData.category,
    id: feeData.id,
    feesFacilities: feeData.feesFacilities,
  };
};

const useGetFee = ({ id }: { id: string }) => {
  return useQuery<FeeData, Error>({
    queryKey: [PATH_FEES, id],
    queryFn: () => getFeeById({ id }),
    enabled: !!id,
  });
};

export { useGetFee, getFeeById };
