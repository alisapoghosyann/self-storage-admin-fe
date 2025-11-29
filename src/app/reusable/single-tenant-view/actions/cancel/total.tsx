import { Text, TextStyle } from '@/app/elements/typography/text';
import { getDateForTotal } from '@/helpers/get-date-for-total';
import getCurrency from '@/helpers/getCurrency';
import React, { useEffect, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import EditSummaryItem from './summary';
import { IRentalTotal } from '@/types/data-types/rental';
import { useFormContext } from 'react-hook-form';

const RentalTotal = ({
  totalData,
  dataList,
}: {
  totalData?: IRentalTotal;
  dataList?: [string, { name: string; total: number }[]][];
}) => {
  const { watch } = useFormContext();
  const currencyValue = getCurrency();
  const refundRental = getDateForTotal(totalData?.unit.moveInDate || '');
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const values = watch();
    let currentTotal = 0;

    values.merchandise.forEach(({ amount }: { amount: number }) => {
      currentTotal += amount;
    });
    values.fees.forEach(({ amount }: { amount: number }) => {
      currentTotal += amount;
    });
    currentTotal += values.insurance?.[0]?.amout || 0;
    currentTotal += values?.taxes || 0;
    currentTotal += values?.rental || 0;

    setTotal(currentTotal);
  }, [watch()]);

  return (
    <div className="flex flex-col justify-between">
      <Text
        value="Please make sure to check refund summary in details before canceling reservation."
        style={TextStyle.BodyBaseLargeBold}
        className="text-gray-900"
      />
      <div className="mt-4">
        <Text
          value={'Refund Summary'}
          style={TextStyle.BodySmMedium}
          className="text-gray-600"
        />
      </div>
      <div className="w-full rounded-2xl border border-gray-200 bg-white px-[14px] py-[18px]">
        <div className="mt-2 flex justify-between">
          <Text
            value={`Refund Rental ${refundRental}`}
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-700"
          />
          <Text
            value={`${currencyValue}${((totalData?.unit.total || 0) / 100)?.toFixed(2)}`}
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
          />
        </div>
        {totalData?.taxes ? (
          <div className="mt-2 flex justify-between">
            <Text
              value="Taxes"
              style={TextStyle.BodyBaseLargeMedium}
              className="text-gray-700"
            />
            <Text
              value={`${currencyValue}${(totalData?.taxes / 100)?.toFixed(2)}`}
              style={TextStyle.BodyBaseLargeMedium}
              className="text-gray-500"
            />
          </div>
        ) : null}
        {dataList?.length &&
          dataList.map(([title, items], sectionIdx) => {
            if (!items?.length) return;
            return (
              <div key={sectionIdx} className="mt-[10px] flex flex-col">
                <Text
                  value={title}
                  style={TextStyle.BodyBaseLargeMedium}
                  className="capitalize text-gray-700"
                />
                <div
                  className={twMerge(
                    'mt-3 flex flex-col gap-2 pl-3',
                    title === 'Fees' &&
                      'border-b-[1px] border-gray-200 pb-[10px]',
                  )}
                >
                  {items?.map(
                    (
                      item: { name: string; total: number },
                      itemIdx: number,
                    ) => (
                      <EditSummaryItem
                        key={`${sectionIdx}-${itemIdx}`}
                        item={item}
                        title={title}
                        itemIdx={itemIdx}
                        currencyValue={currencyValue}
                      />
                    ),
                  )}
                </div>
              </div>
            );
          })}

        <div className="mt-[10px] flex justify-between">
          <Text
            value="Refund amount after adjustment"
            style={TextStyle.BodyBaseLargeSemibold}
            className="text-gray-900"
          />
          <Text
            value={total.toFixed(2)}
            style={TextStyle.BodyBaseLargeSemibold}
            className="text-gray-900"
          />
        </div>
      </div>
    </div>
  );
};

export default RentalTotal;
