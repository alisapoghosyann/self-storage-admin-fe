import { useUnitPrice } from '@/api/rental/unitPrice';
import SelectDate from '@/app/elements/date';
import RadioButton from '@/app/elements/radio';
import SelectWrapper from '@/app/elements/select/select';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Spinner from '@/app/reusable/spinner';
import Tooltip from '@/app/reusable/tooltip/tooltip';
import { getDateForTotal } from '@/helpers/get-date-for-total';
import getCurrency from '@/helpers/getCurrency';
import { IPackageType, IUnit } from '@/types/data-types/rental';
import { Controller, useFormContext } from 'react-hook-form';
import { twMerge } from 'tailwind-merge';

interface ITypeBox {
  packageType: IPackageType;
}

interface IPackageData {
  id: number;
  name: string;
  packageTypes: IPackageType[];
}

interface IPackage {
  data: IPackageData;
  search: string;
}

const UnitPriceText = ({
  name,
  price,
  isRed = false,
  isTotal = false,
}: {
  name: string;
  price: number;
  isRed?: boolean;
  isTotal?: boolean;
}) => {
  const currencyValue = getCurrency();
  return (
    <div className="flex justify-between">
      <Text
        style={
          isTotal || isRed ? TextStyle.BodySmSemiBold : TextStyle.BodySmMedium
        }
        className={isTotal || isRed ? 'text-gray-600' : 'text-gray-500'}
        value={name}
      />
      <Text
        style={isTotal ? TextStyle.BodySmSemiBold : TextStyle.BodySmMedium}
        className={
          isRed ? 'text-red-600' : isTotal ? 'text-gray-600' : 'text-gray-500'
        }
        value={`${currencyValue}${(price / 100).toFixed(2)}`}
      />
    </div>
  );
};

const highlightMatch = (text: string, search: string) => {
  if (!search) return text;
  const regex = new RegExp(`(${search})`, 'gi');
  return text.split(regex).map((part, i) =>
    part.toLowerCase() === search.toLowerCase() ? (
      <span
        key={i}
        className="rounded-lg bg-orange-100 p-1 shadow-[0px_2px_2px_0px_#0000001A]"
        style={{ width: '88px', height: '26px' }}
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
};

const Package = ({ data, search }: IPackage) => {
  const { setValue, register, getValues, watch } = useFormContext();
  const currencyValue = getCurrency();
  const packageId = getValues('packageId');
  const { data: unitPrice, isFetching } = useUnitPrice({
    rentalId: watch('rentalId'),
    moveInDate: watch('moveInDate'),
    packageTypeId: watch('packageType')?.id,
  });

  const isSearchedPackage =
    (search.toLowerCase().includes(data.name.toLowerCase()) ||
      data.packageTypes.find(
        (type) =>
          search.toLowerCase().includes(type.name.toLowerCase()) ||
          type.name.toLowerCase().includes(search.toLowerCase()) ||
          type.units.find(
            (unit) =>
              search.toLowerCase().includes(unit.name.toLowerCase()) ||
              unit.name.toLowerCase().includes(search.toLowerCase()),
          ) ||
          `${type.price}`.toLowerCase().includes(search.toLowerCase()) ||
          type.filters.find((filter: string) =>
            search.toLowerCase().includes(filter.toLowerCase()),
          ),
      )) &&
    search != '';

  const handleDateChange = (date: Date | null) => {
    const currentDate = new Date();

    if (!!date && currentDate < date) setValue('moveInDate', date);
  };

  const handleCheckPackageId = () => {
    if (packageId === data.id) {
      setValue('packageId', null);
      setValue('packageName', null);
      setValue('packageType', null);
      setValue('unitId', null);
      setValue('moveInDate', '');
    } else {
      setValue('packageId', data.id);
      setValue('packageName', data.name);
      setValue('packageType', null);
      setValue('unitId', null);
      setValue('moveInDate', '');
    }
  };

  const TypeBox = ({ packageType }: ITypeBox) => {
    const isActive = getValues('packageType')?.id == packageType.id;

    const handleCheckPackageType = (packageType: IPackageType): void => {
      setValue('packageId', data.id);
      setValue('packageName', data.name);
      setValue('packageType', isActive ? null : packageType);
      setValue('unitId', null);
      setValue('moveInDate', '');
    };
    const matchingUnit = search.length
      ? packageType.units.find(
          (unit) =>
            search.toLowerCase().includes(unit.name.toLowerCase()) ||
            unit.name.toLowerCase().includes(search.toLowerCase()),
        )
      : undefined;

    const allUnits = packageType.units.flatMap((unit) => unit.status);
    const inUse = allUnits.filter((status) => status === 'complated').length;

    return (
      <Tooltip
        message={matchingUnit?.name ?? ''}
        tooltipArrowClassName={twMerge(
          'border-b-orange-600',
          !matchingUnit?.name && 'hidden',
        )}
        tooltipClassName={twMerge(
          'w-auto group-hover:bg-orange-600',
          !matchingUnit?.name && 'hidden',
        )}
        textClassName="text-center"
      >
        <div
          onClick={() => handleCheckPackageType(packageType)}
          className={twMerge(
            'flex h-full min-h-[179px] w-[129px] cursor-pointer flex-col rounded-xl border p-2.5',
            !!matchingUnit?.name
              ? 'ring-[2px] ring-orange-600'
              : isActive
                ? 'ring-[2px] ring-primary-400'
                : '',
          )}
        >
          <div className="flex justify-between">
            <Text
              className="text-primary-600"
              style={TextStyle.BodySmSemiBold}
              value={`${currencyValue}${packageType.price}`}
            />
            <Text
              style={TextStyle.BodySmMedium}
              className="text-gray-300"
              value={`${inUse}/${allUnits.length}`}
            />
          </div>
          <Text
            className="truncate text-gray-700"
            style={TextStyle.BodySmSemiBold}
            value={highlightMatch(packageType.name, search) as string}
          />
          {packageType.filters.length > 5 ? (
            <>
              {packageType.filters.slice(0, 4).map((filter, index) => (
                <Text
                  key={index}
                  style={TextStyle.BodySmRegular}
                  className="truncate text-gray-500"
                  value={filter}
                />
              ))}
              <Text
                style={TextStyle.BodySmRegular}
                className="truncate text-gray-500"
                value={`${packageType.filters.length - 4} More`}
              />
            </>
          ) : (
            packageType.filters.map((filter, index) => (
              <Text
                key={index}
                style={TextStyle.BodySmRegular}
                className="truncate text-gray-500"
                value={filter}
              />
            ))
          )}
        </div>
      </Tooltip>
    );
  };

  const dateText = getDateForTotal(watch('moveInDate'));

  return (
    <div className="flex w-full flex-col rounded-xl border bg-white px-4 py-[11px]">
      <div className="flex items-center">
        <RadioButton
          id={String(data.id)}
          active={packageId == data.id}
          onClick={handleCheckPackageId}
        />
        <div
          onClick={handleCheckPackageId}
          className="ml-3 flex cursor-pointer flex-col"
        >
          <div className="p-1">
            <Text
              style={TextStyle.BodyBaseLargeMedium}
              value={highlightMatch(data.name, search) as string}
            />
          </div>
          {!(packageId == data.id || isSearchedPackage) && (
            <Text
              style={TextStyle.BodySmMedium}
              className="text-gray-300"
              value={data.packageTypes.map((type) => type.name).join(', ')}
            />
          )}
        </div>
      </div>
      {(packageId == data.id || isSearchedPackage) && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-3 flex flex-col gap-3.5"
        >
          <div className="flex justify-start gap-2">
            {data.packageTypes.map((packageType) => (
              <TypeBox key={packageType.id} packageType={packageType} />
            ))}
          </div>
          {!!getValues('packageType') && packageId == data.id && (
            <>
              <Controller
                {...register('unitId')}
                render={({ field }) => (
                  <SelectWrapper
                    controlClassname="h-12 py-0 text-sm/[22.4px] font-medium"
                    value={field.value ?? ''}
                    options={getValues('packageType').units.map(
                      (type: IUnit) => ({
                        value: type.id || '',
                        label: type.name || '',
                      }),
                    )}
                    placeholder="Select Unit ID"
                    onChange={(selected) => {
                      setValue('unitId', selected);
                    }}
                  />
                )}
              />
              <SelectDate
                dateClassName="h-12"
                inputClassName="text-sm/[22.4px] font-medium  text-gray-900 placeholder:text-base placeholder:font-normal -mr-12"
                date={getValues('moveInDate')}
                id="moveInDate"
                mode="future"
                placeholder="Scheduled Move-in Date"
                isRequired={false}
                onChange={handleDateChange}
              />
              {isFetching ? (
                <Spinner />
              ) : unitPrice ? (
                <div className="flex flex-col gap-1">
                  <UnitPriceText
                    name={`Rent Rate ${dateText}`}
                    price={unitPrice.proratedRent}
                  />
                  <UnitPriceText
                    name="Reservation Fees"
                    price={unitPrice.reservationFeesSumForFirstMonth}
                  />
                  <UnitPriceText
                    name={`Monthly Fees ${dateText}`}
                    price={unitPrice.monthlyFeesForFirstMonth}
                  />
                  <UnitPriceText
                    name="Total Due at Move-in"
                    price={unitPrice.totalDueAtMoveIn}
                    isRed
                  />
                  <UnitPriceText
                    name="Rent Rate Monthly"
                    price={unitPrice.rentRate}
                  />
                  <UnitPriceText
                    name="Monthly Fees Monthly"
                    price={unitPrice.monthlyFeesSum}
                  />
                  <UnitPriceText
                    name="Total Due Monthly"
                    price={unitPrice.totalDueMonthly}
                    isTotal
                  />
                </div>
              ) : null}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Package;
