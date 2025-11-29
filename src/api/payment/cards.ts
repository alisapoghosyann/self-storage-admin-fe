import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { PATH_CARDS } from './path';

export interface CardsResponse {
  id: number;
  last4: string;
  brand: string;
}

const getCards = async (tenantId: number): Promise<CardsResponse[]> => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: CardsResponse[] = await API.get(
    `${PATH_CARDS}/${companyId}/${tenantId}`,
  );
  return result;
};

const useCards = ({ tenantId }: { tenantId: number }) => {
  return useQuery({
    queryKey: [PATH_CARDS, tenantId],
    queryFn: () => getCards(tenantId),
  });
};

export { useCards };
