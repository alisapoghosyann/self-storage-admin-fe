import React from 'react';
import PaginationControls from './pagination-controls';
import { useSearchParams } from 'next/navigation';

interface StandalonePaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  total: number;
}

const StandalonePagination: React.FC<StandalonePaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  total,
}) => {
  const searchParams = useSearchParams();

  const updateUrlParams = (page: number, pageSize: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', String(page));
    newParams.set('pageSize', String(pageSize));
    window.history.replaceState(null, '', `?${newParams.toString()}`);
  };

  const handlePageChange = (newPage: number) => {
    updateUrlParams(newPage, pageSize);
  };

  const handlePageSizeChange = (newSize: number) => {
    updateUrlParams(currentPage, newSize);
  };

  return (
    <PaginationControls
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={pageSize}
      onPageChange={handlePageChange}
      onPageSizeChange={handlePageSizeChange}
      total={total}
    />
  );
};

export default StandalonePagination;
