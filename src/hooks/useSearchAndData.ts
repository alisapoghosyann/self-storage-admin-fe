import { useUsers } from '@/api/users';
import { useSearchParams } from 'next/navigation';

export const useSearchAndData = () => {
  const searchParams = useSearchParams();
  const pageParam = searchParams.get('page');
  const pageSizeParam = searchParams.get('pageSize');
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const currentpageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;

  const { data, isPending } = useUsers();

  return { data, isPending, currentPage, currentpageSize, searchParams };
};
