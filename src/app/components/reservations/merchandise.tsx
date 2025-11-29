import SearchIcon from '@/assets/icons/search.svg';
import TextField from '@/app/elements/input/input';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Button from '@/app/elements/button/button';
import { useFormContext } from 'react-hook-form';
import { useMerchandise } from '@/api/merchandise';
import Spinner from '@/app/reusable/spinner';
import NoData from '@/app/reusable/no-data';
import Image from 'next/image';
import { IMerchandiseBoxes } from '@/types/data-types/merchandise';
import PlusIcon from '@/assets/icons/blue-plus.svg';
import MinusIcon from '@/assets/icons/blue-minus.svg';
import { useState } from 'react';
import useDebounce from '@/hooks/useDebounce';
import getCurrency from '@/helpers/getCurrency';

const Merchandise = () => {
  const currencyValue = getCurrency();
  const { setValue, watch } = useFormContext();
  const merchandiseValues = watch('merchandises') || [];
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 2000);

  const { data, isFetching } = useMerchandise({
    facility: watch('facilityIds').value,
    debouncedSearch: debouncedSearch || null,
  });
  const merchandiseData = data?.data;

  const Boxes = ({ data }: { data: IMerchandiseBoxes }) => {
    const obj = merchandiseValues.find(
      (box: IMerchandiseBoxes) => box.id == data.id,
    ) || {
      ...data,
      count: 0,
    };

    const increment = () => {
      obj.count += 1;
      if (obj.count == 1) {
        setValue('merchandises', [...merchandiseValues, obj]);
      } else {
        setValue('merchandises', merchandiseValues);
      }
    };

    const decrement = () => {
      obj.count -= 1;
      if (obj.count == 0) {
        setValue(
          'merchandises',
          merchandiseValues.filter((box: IMerchandiseBoxes) => box.count != 0),
        );
      } else {
        setValue('merchandises', merchandiseValues);
      }
    };

    return (
      <div className="mb-4 flex h-[208px] w-[138px] flex-col gap-2 rounded-xl border bg-white p-2">
        <Image
          src={data.img || ''}
          alt={data.name}
          height={85}
          width={122}
          className="h-[85px] w-[122px] rounded-lg bg-slate-700 object-cover"
        />
        <div>
          <Text
            className="truncate text-gray-900"
            style={TextStyle.BodySmSemiBold}
            value={data.name}
          />
          <div className="flex justify-between">
            <Text
              className="text-gray-900"
              style={TextStyle.BodySmRegular}
              value={`${currencyValue}${(data.price / 100).toFixed(2)}`}
            />
            <Text
              className="text-gray-500"
              style={TextStyle.BodySmallMedium}
              value={`${data.inventory}pcs.`}
            />
          </div>
        </div>
        <div className="flex w-full items-center justify-between rounded-lg border border-primary-600">
          <Button
            variant="ghost"
            type="button"
            disabled={!obj || obj.count == 0}
            onClick={decrement}
          >
            <MinusIcon />
          </Button>
          <Text style={TextStyle.BodySmRegular} value={obj.count} />
          <Button
            variant="ghost"
            type="button"
            onClick={increment}
            disabled={obj.count == data.inventory}
          >
            <PlusIcon />
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <TextField
        id="search"
        label="Search Items"
        suffixIcon={<SearchIcon />}
        suffixIconClassName="w-6 h-6"
        className="w-full"
        placeholder="Search Items"
        onChange={(e) => setSearch(e.target.value)}
      />
      {isFetching ? (
        <div className="col-span-4 flex w-full justify-center py-24">
          <Spinner />
        </div>
      ) : merchandiseData?.length ? (
        <div className="grid grid-cols-3">
          {merchandiseData?.map((item) =>
            item.facilityMerchandises.map((merchandise, index: number) => (
              <Boxes
                key={`${item.id}-${index}`}
                data={{
                  id: item.id,
                  name: item.name,
                  img: item.merchandiseImageUrl,
                  price: merchandise.price,
                  inventory: merchandise.inventory,
                  count: 0,
                }}
              />
            )),
          )}
        </div>
      ) : (
        <div className="flex w-full justify-center">
          <NoData />
        </div>
      )}
    </div>
  );
};

export default Merchandise;
