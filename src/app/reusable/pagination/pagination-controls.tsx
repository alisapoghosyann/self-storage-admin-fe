import { Text, TextStyle } from '@/app/elements/typography/text';
import ChevronLight from '@/assets/icons/chevron-left-light.svg';
import ChevronRight from '@/assets/icons/chevron-right.svg';
import SelectWrapper from '@/app/elements/select/select';
import Button from '@/app/elements/button/button';
import React from 'react';
import { PAGE_SIZE_OPTIONS } from '@/constants/data/options';

interface CommonPaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  total: number;
}

const PaginationControls: React.FC<CommonPaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
  total,
}) => {
  const renderPaginationButtons = (): React.ReactNode[] => {
    const buttons: React.ReactNode[] = [];
    for (let i = 0; i < totalPages; i++) {
      if (i === 0 || i === totalPages - 1 || Math.abs(i - currentPage) <= 1) {
        buttons.push(
          <Button
            key={i}
            variant="secondary"
            className="h-12 min-w-12 px-[10px]"
            onClick={() => onPageChange(i + 1)}
          >
            <Text
              style={TextStyle.Header5}
              value={(i + 1).toString()}
              className={
                currentPage - 1 === i ? 'text-primary-600' : 'text-gray-400'
              }
            />
          </Button>,
        );
      } else if (
        (i === currentPage - 2 || i === currentPage + 2) &&
        !buttons.some((btn) => (btn as React.ReactElement).key === `dots-${i}`)
      ) {
        buttons.push(
          <Button
            key={`dots-${i}`}
            variant="secondary"
            className="h-12 min-w-12 px-[10px] font-bold text-gray-400"
            onClick={() => onPageChange(i)}
          >
            ...
          </Button>,
        );
      }
    }
    return buttons;
  };

  const pageSizeSelectOptions = PAGE_SIZE_OPTIONS.map((size) => ({
    value: size,
    label: `${size}`,
  }));

  return (
    <div className="mt-6 flex items-center justify-between gap-2">
      {!!totalPages && total > 10 ? (
        <div className="flex items-center gap-2">
          <Text
            style={TextStyle.BodyBaseLargeSemibold}
            className="text-gray-900"
            value="Show rows:"
          />
          <SelectWrapper
            isRelative={false}
            instanceId="pagination-select"
            value={
              pageSizeSelectOptions.find(
                (option) => option.value === pageSize,
              ) || pageSizeSelectOptions[0]
            }
            onChange={(newValue) => {
              if (!newValue || Array.isArray(newValue)) {
                return;
              }
              if ('value' in newValue && newValue.value) {
                onPageSizeChange(Number(newValue.value));
              }
            }}
            options={pageSizeSelectOptions.filter(
              (item) => item.value <= total,
            )}
            menuPlacement="top"
            className="w-[123px]"
            isSearchable={false}
            isDisabled={false}
          />
        </div>
      ) : null}
      {totalPages > 1 ? (
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            className="mr-3 h-12 px-[10px]"
            onClick={() => onPageChange(currentPage - 2)}
            disabled={currentPage <= 1}
          >
            {currentPage <= 1 ? (
              <ChevronLight />
            ) : (
              <ChevronRight className="rotate-[180deg]" />
            )}
          </Button>

          {renderPaginationButtons()}

          <Button
            variant="secondary"
            className="ml-3 h-12 px-[10px]"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage - 1 >= totalPages - 1}
          >
            {currentPage - 1 >= totalPages - 1 ? (
              <ChevronLight className="rotate-[180deg]" />
            ) : (
              <ChevronRight />
            )}
          </Button>
        </div>
      ) : null}
    </div>
  );
};
export default PaginationControls;
