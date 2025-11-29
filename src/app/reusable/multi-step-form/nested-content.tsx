import ChevronDown from '@/assets/icons/chevron-bottom.svg';
import ChevronRight from '@/assets/icons/chevron-right.svg';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { NestedContent } from '@/types/data-types/data';
import Button from '@/app/elements/button/button';
import { twMerge } from 'tailwind-merge';

type NestedContentSectionProps = {
  nestedContent: NestedContent[];
  nestedStep: number | null;
  onNestedStepChange: (nestedIdx: number) => void;
};

const NestedContentSection: React.FC<NestedContentSectionProps> = ({
  nestedContent,
  nestedStep,
  onNestedStepChange,
}) => {
  return (
    <div className="prevent-toggle mt-2 flex max-h-[calc(100vh-405px)] w-full max-w-[419px] flex-col gap-2">
      {nestedContent?.map((nestedItem, nestedIdx) => {
        return (
          <div
            key={nestedIdx}
            className={twMerge(
              'group/item group flex w-full cursor-pointer flex-col justify-between gap-2 rounded-2xl bg-white px-[17px] py-[14px]',
              nestedItem.error ? 'border border-red-600' : '',
            )}
            onClick={() => onNestedStepChange(nestedIdx)}
          >
            <div className="flex w-full items-center justify-between">
              <Text
                value={nestedItem.title}
                style={TextStyle.BodySmMedium}
                className="max-w-[315px] truncate text-gray-600"
              />
              <div className="flex items-center gap-3">
                {nestedItem.hasDelete && (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (nestedItem.onDelete) {
                        onNestedStepChange(nestedIdx ? nestedIdx - 1 : 0);
                        nestedItem.onDelete();
                      }
                    }}
                    variant="ghost"
                    type="button"
                    className="p-0 opacity-0 group-hover/item:opacity-100"
                  >
                    <Text
                      style={TextStyle.BodySmMedium}
                      className="text-red-600"
                      value="Delete"
                    />
                  </Button>
                )}
                {nestedStep === nestedIdx ? <ChevronRight /> : <ChevronDown />}
              </div>
            </div>
            {nestedStep === nestedIdx &&
              nestedItem?.info?.map((el, idx) => {
                if (!el.value) return;
                return (
                  <div key={idx} className="flex flex-col flex-nowrap gap-2">
                    <div className="flex gap-1">
                      <Text
                        className="whitespace-nowrap text-gray-900"
                        value={el.title + ':'}
                        style={TextStyle.BodyBaseLargeSemibold}
                      />
                      <Text
                        className="max-w-[315] truncate text-gray-600"
                        value={el.value}
                        style={TextStyle.BodyBaseLarge}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        );
      })}
    </div>
  );
};

export default NestedContentSection;
