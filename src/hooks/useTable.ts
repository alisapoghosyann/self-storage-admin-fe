import { useState, useEffect, useRef } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
} from '@tanstack/react-table';

export const useTable = <T>(
  columns: ColumnDef<T, keyof T | undefined>[],
  data: T[],
) => {
  const [isLastColumnPinned, setIsLastColumnPinned] = useState(false);
  const [isFirstTwoColumnsPinned, setIsFirstTwoColumnsPinned] = useState(false);
  const tableContainerRef = useRef<HTMLDivElement>(null);

  const table = useReactTable({
    data,
    columns,
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleScroll = () => {
    if (tableContainerRef.current) {
      const scrollLeft = tableContainerRef.current.scrollLeft;
      const containerWidth = tableContainerRef.current.offsetWidth;
      const tableWidth = tableContainerRef.current.scrollWidth;

      const lastColumn =
        table.getHeaderGroups()[0].headers[
          table.getHeaderGroups()[0].headers.length - 1
        ];

      const lastColumnWidth = lastColumn.getSize() - 100;
      const isLastColumnVisible =
        scrollLeft + containerWidth < tableWidth - lastColumnWidth;

      const shouldPinFirstTwo = scrollLeft > 0;

      setIsFirstTwoColumnsPinned(shouldPinFirstTwo);
      setIsLastColumnPinned(isLastColumnVisible);
    }
  };

  useEffect(() => {
    const container = tableContainerRef.current;
    if (data.length) {
      handleScroll();
    }
    if (container) {
      container.addEventListener('scroll', handleScroll);
      window.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => {
        container.removeEventListener('scroll', handleScroll);
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, [data]);

  return {
    table,
    tableContainerRef,
    isLastColumnPinned,
    isFirstTwoColumnsPinned,
  };
};
