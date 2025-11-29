import Search from '@/app/elements/search/search';
import { Text, TextStyle } from '@/app/elements/typography/text';
import React from 'react';
import { twMerge } from 'tailwind-merge';
import ListIcon from '@/assets/icons/list.svg';

interface ITableHeader {
  total: number;
  totalTitle: string;
  children?: React.ReactNode;
  showFilter?: boolean;
}

const TableHeaderInfo = ({
  total,
  totalTitle,
  children,
  showFilter,
}: ITableHeader) => {
  const childrenArray = React.Children.toArray(children);

  return (
    <div
      className={twMerge(
        'flex w-full items-center gap-3 pb-3',
        total !== 0 ? 'justify-between' : 'justify-end',
      )}
    >
      {total > 0 ? (
        <div className="flex w-auto pl-[22px]">
          <Text
            value={`${
              total > 1
                ? `All ${total} ` +
                  (['s', 'x', 'z', 'ch', 'sh', 'o'].some((char) =>
                    totalTitle.endsWith(char),
                  )
                    ? totalTitle + 'es'
                    : totalTitle + 's')
                : `${total} ${totalTitle}`
            }`}
            className="mr-1 text-gray-600"
            style={TextStyle.BodyBaseLargeMedium}
          />
        </div>
      ) : total < 0 ? (
        <div className="flex w-auto gap-2 pl-[22px]">
          <ListIcon />
          <Text
            value={totalTitle}
            className="ml-1 text-gray-600"
            style={TextStyle.BodyBaseLargeMedium}
          />
        </div>
      ) : null}
      <div className="flex items-center justify-between">
        {showFilter && childrenArray[0] ? childrenArray[0] : null}
        <Search />
        {showFilter && childrenArray[1] ? childrenArray[1] : childrenArray}
      </div>
    </div>
  );
};

export default TableHeaderInfo;
