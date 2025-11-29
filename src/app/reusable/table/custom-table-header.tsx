import { flexRender, HeaderGroup } from '@tanstack/react-table';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';

interface CustomTableHeaderProps {
  headerGroups: HeaderGroup<unknown>[];
  isFirstTwoColumnsPinned: boolean;
  isLastColumnPinned: boolean;
}

const CustomTableHeader = ({
  headerGroups,
  isFirstTwoColumnsPinned,
  isLastColumnPinned,
}: CustomTableHeaderProps) => {
  return (
    <thead>
      {headerGroups.map((headerGroup) => (
        <tr
          key={headerGroup.id}
          className="border-b border-b-gray-100 text-left"
        >
          {headerGroup.headers.map((header, index) => (
            <th
              key={header.id}
              colSpan={header.colSpan}
              className={twMerge(
                'whitespace-nowrap py-5 pl-6 text-left',
                header.id !== 'action' ? 'w-[13vw]' : 'max-w-[57px]',
                index < 1 && isFirstTwoColumnsPinned
                  ? 'sticky left-0 z-10 bg-gray-50'
                  : '',
                index === headerGroup.headers.length - 1 && isLastColumnPinned
                  ? 'sticky right-0 z-10 bg-gray-50 shadow-drop'
                  : '',
              )}
            >
              <Text
                className="text-gray-900"
                style={TextStyle.BodyBaseLargeSemibold}
                value={
                  header.isPlaceholder
                    ? ''
                    : (flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      ) as string)
                }
              />
            </th>
          ))}
        </tr>
      ))}
    </thead>
  );
};

export default CustomTableHeader;
