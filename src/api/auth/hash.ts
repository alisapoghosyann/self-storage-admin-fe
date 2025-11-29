import { useQuery } from '@tanstack/react-query';
import { HASH_CHECK_PATH } from './path';
import { API } from '..';
import { AxiosError } from 'axios';

const checkHash = async (hash: string) => {
  if (!hash) {
    throw new Error('Hash is missing');
  }
  try {
    const response = await API.get(`${HASH_CHECK_PATH}?hash=${hash}`);
    return response;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    throw new Error(axiosError?.message || 'Hash validation failed');
  }
};

const useHashValidation = (hash: string) => {
  return useQuery({
    queryKey: ['hashCheck', hash],
    queryFn: () => checkHash(hash),
  });
};

export { useHashValidation };
