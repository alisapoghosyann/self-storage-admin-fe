import React, { ReactNode } from 'react';
import { useTable } from '@/hooks/useTable';
import CustomTableBody from './custom-table-body';
import { ColumnDef } from '@tanstack/react-table';
import CustomTableHeader from './custom-table-header';
import StandalonePagination from '../pagination/standalone-pagination';
import { twMerge } from 'tailwind-merge';
import { usePathname } from 'next/navigation';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  total: number;
  pageSize: number;
}

interface TableProps<T> {
  columns: ColumnDef<unknown>[];
  data: T[];
  children?: ReactNode;
  pagination?: PaginationProps;
  disableTruncate?: boolean;
  tableClassName?: string;
  onClick?: (row: unknown) => void;
}

const Table = <T,>({
  columns,
  data,
  children,
  pagination,
  disableTruncate,
  tableClassName,
  onClick,
}: TableProps<T>) => {
  const {
    table,
    tableContainerRef,
    isLastColumnPinned,
    isFirstTwoColumnsPinned,
  } = useTable(columns, data);
  const pathname = usePathname();
  const isNotFull = pathname.includes('insurances');

  return (
    <div>
      {children && (
        <div className="flex items-center justify-between border-b border-b-gray-100">
          {children}
        </div>
      )}
      <div
        ref={tableContainerRef}
        className={twMerge(
          'block max-w-full overflow-x-auto',
          data?.length && !isNotFull ? 'min-h-[calc(100vh-402px)]' : '',
        )}
      >
        <table className={twMerge(tableClassName || 'w-full')}>
          <CustomTableHeader
            headerGroups={table.getHeaderGroups()}
            isFirstTwoColumnsPinned={isFirstTwoColumnsPinned}
            isLastColumnPinned={isLastColumnPinned}
          />
          <CustomTableBody
            onClick={onClick}
            rows={table?.getRowModel()?.rows}
            isFirstTwoColumnsPinned={isFirstTwoColumnsPinned}
            isLastColumnPinned={isLastColumnPinned}
            disableTruncate={disableTruncate}
          />
        </table>
      </div>
      {pagination ? <StandalonePagination {...pagination} /> : null}
    </div>
  );
};

export default Table;
