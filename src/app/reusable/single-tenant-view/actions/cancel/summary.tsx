import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import { Text, TextStyle } from '@/app/elements/typography/text';
import EditBtn from '@/assets/icons/edit.svg';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';
import { useEffect, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';

interface IOrderSummery {
  name: string;
  price?: number;
  count?: number;
  total: number;
}

const EditSummaryItem = ({
  item,
  itemIdx,
  title,
  currencyValue,
}: {
  item: IOrderSummery;
  itemIdx: number;
  title: string;
  currencyValue: string;
}) => {
  const [isDisplayInput, setDisplayInput] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const { watch } = useFormContext();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setDisplayInput(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setDisplayInput]);

  const value = watch(`${title}.${itemIdx}.amount`);

  return (
    <div key={itemIdx} className="flex justify-between">
      <Text
        style={TextStyle.BodyBaseLargeMedium}
        className="text-gray-500"
        value={
          item.name +
          (item.count
            ? ` x ${item.count ?? 1}` +
              (item.count > 1
                ? `(${currencyValue}${((item.price || 0) / 100)?.toFixed(2)} each)`
                : '')
            : '')
        }
      />
      <div className="flex items-center gap-2">
        <div className="group relative flex w-fit items-center gap-2">
          <div
            ref={modalRef}
            className="flex h-7 items-center transition-opacity duration-200"
          >
            <Text
              value={currencyValue}
              style={TextStyle.BodyBaseLargeMedium}
              className="text-gray-500"
            />
            {isDisplayInput ? (
              <TextField
                id={`${title}.${itemIdx}.amount}`}
                name={`${title}.${itemIdx}.amount`}
                className="ml-1"
                inputClassName="w-[76px] h-9 text-center"
                withController
                defaultValue={String(item.total / 100)}
                onKeyDown={(e) => e.key === 'Enter' && setDisplayInput(false)}
                onChange={(e, field) => {
                  const value = formatNotWholeNumbers(
                    e.target.value,
                    item.total,
                  );
                  return !value ? (value === '' ? 0 : field?.value) : value;
                }}
              />
            ) : (
              <>
                <Text
                  value={(!value && +value !== 0
                    ? item.total / 100
                    : +value
                  ).toFixed(2)}
                  style={TextStyle.BodyBaseLargeMedium}
                  className="text-gray-500"
                />
                <Button
                  variant="ghost"
                  onClick={() => setDisplayInput(true)}
                  className="mb-1 ml-2 hidden p-0 group-hover:block"
                >
                  <EditBtn />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditSummaryItem;
