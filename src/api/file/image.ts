import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_FILE_NAME } from './path';

const getImageUrlByName = async (name?: string) => {
  const result: string = await API.get(PATH_FILE_NAME, { name });
  return result;
};

const useImageByName = (name?: string) => {
  return useQuery({
    queryKey: [name],
    queryFn: () => getImageUrlByName(name),
    enabled: !!name,
  });
};

export { useImageByName };
