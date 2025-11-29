import { flexRender, Row, Cell, ColumnDef } from '@tanstack/react-table';
import { twMerge } from 'tailwind-merge';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import EllipsisWithTooltip from '@/app/reusable/elipsis-with-tooltip';

interface CustomTableBodyProps<T> {
  rows: Row<T>[];
  isFirstTwoColumnsPinned: boolean;
  isLastColumnPinned: boolean;
  disableTruncate?: boolean;
  onClick?: (row: T) => void;
}

const CustomTableBody = <T,>({
  rows,
  isFirstTwoColumnsPinned,
  isLastColumnPinned,
  onClick,
}: CustomTableBodyProps<T>) => {
  const pathname = usePathname();
  const showBorder = !pathname.includes('insurances');

  return (
    <tbody>
      {rows.map((row) => (
        <tr
          key={row.id}
          className={twMerge(
            'hover:bg-primary-50',
            showBorder ? 'border-b border-b-gray-100' : '',
          )}
        >
          {row.getVisibleCells().map((cell: Cell<T, unknown>, index) => {
            const cellContent = flexRender(
              cell.column.columnDef.cell,
              cell.getContext(),
            );
            return (
              <td
                onClick={
                  onClick && index !== row.getVisibleCells()?.length - 1
                    ? () => onClick(row.original)
                    : undefined
                }
                key={cell.id}
                className={twMerge(
                  'py-5 pl-6',
                  cell.column.id !== 'action' ? 'w-[13vw]' : '',
                  index < 1 && isFirstTwoColumnsPinned
                    ? 'sticky left-0 z-10 bg-gray-50 hover:z-20'
                    : '',
                  index === row.getVisibleCells()?.length - 1 &&
                    isLastColumnPinned
                    ? 'sticky right-0 z-10 bg-gray-50 shadow-drop'
                    : '',
                )}
              >
                <TdComponent
                  cellContent={cellContent}
                  columnDef={cell.column.columnDef}
                />
              </td>
            );
          })}
        </tr>
      ))}
    </tbody>
  );
};

const TdComponent = <T,>({
  cellContent,
  columnDef,
}: {
  cellContent: ReactNode;
  columnDef: ColumnDef<T>;
}) => {
  const type = columnDef.meta?.type;
  const className = columnDef.meta?.className;

  if (type === 'truncate' && className)
    return <EllipsisWithTooltip text={cellContent} className={className} />;

  return cellContent;
};

export default CustomTableBody;
