import { useRouter, useSearchParams } from 'next/navigation';
import CloseIcon from '@/assets/icons/close.svg';
import Dollar from '@/assets/icons/currency-dollar.svg';
import { ChangeEvent, useEffect, useState } from 'react';
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import SelectWrapper from '@/app/elements/select/select';
import { MultiValue } from 'react-select';
import { twMerge } from 'tailwind-merge';
import Spinner from '@/app/reusable/spinner';
import { nextTick } from 'process';
import Button from '@/app/elements/button/button';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';
import { useGetFiltersParams } from '@/api/units/filter';
import Option from '@/app/elements/select/options';

interface IFilterForm {
  onClose: () => void;
  haveCloseBtn?: boolean;
  titleClassName: string;
  titleTextClassName: string;
  selectedFacility?: string[] | null;
}

interface IOptions {
  id?: number;
  key?: string;
  label: string;
  value: string | number;
}

const FiltersForm = ({
  onClose,
  titleClassName,
  titleTextClassName,
  haveCloseBtn = true,
  selectedFacility,
}: IFilterForm) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const maxPrice = searchParams.get('maxPrice') || 0;
  const minPrice = searchParams.get('minPrice') || 0;
  const unitSizesParams = searchParams.getAll('unitSizes') || [];
  const filterParams = searchParams.getAll('filters') || [];
  const facility = selectedFacility || [];

  const { data, isFetching } = useGetFiltersParams({ facility });
  const maxPriceData = data?.maxPrice || 0;
  const filtersGroup = data?.filters;
  const unitSizes = data?.unitSizes;
  const unitSizeOptions = unitSizes?.map((option) => ({
    id: Number(option.id),
    label: option.name,
    value: option.name,
    key: new Date().toISOString(),
  }));

  const filtersData = filtersGroup?.map((filter) => {
    const options = filter.filterOptions.map(
      (option) =>
        ({
          id: Number(option.id),
          label: option.name,
          value: option.name,
          key: new Date().toISOString(),
        }) as IOptions,
    );

    return {
      ...filter,
      options,
    };
  });

  const selectedUnitSizes: IOptions[] = [];

  const currentFilters: Record<number, IOptions[]> = {};
  const [selectedFilters, setSelectedFilters] = useState({
    maxPrice: maxPrice ? Number(maxPrice) : Number(maxPriceData),
    minPrice: Number(minPrice),
    unitSizes: selectedUnitSizes,
    filters: currentFilters,
  });

  const handleChangePrice = (
    type: string,
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const value = formatNotWholeNumbers(e.target.value, maxPriceData);
    if (!value && value !== '') return;
    setSelectedFilters((prev) => ({ ...prev, [type]: value }));
  };

  const handleChangeFilterData = (
    type: string,
    value: MultiValue<IOptions>,
    index?: number,
  ) => {
    if (type === 'filters' && index !== undefined) {
      setSelectedFilters((prev) => ({
        ...prev,
        [type]: {
          ...prev[type],
          [index]: value ? value.map((item) => item as IOptions) : [],
        },
      }));
    } else if (type === 'unitSizes') {
      setSelectedFilters((prev) => ({
        ...prev,
        [type]: value ? value.map((item) => item as IOptions) : [],
      }));
    }
  };

  const handleRangeDrag = (value: number[]) => {
    setSelectedFilters((prev) => ({
      ...prev,
      minPrice: value[0],
      maxPrice: value[1] < 1 ? 1 : value[1],
    }));
  };

  const handleResetFilters = () => {
    setSelectedFilters({
      maxPrice: 1,
      minPrice: 0,
      unitSizes: [],
      filters: [] as IOptions[][],
    });
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(selectedFilters).forEach(([key]) => {
      params.delete(key);
    });

    router.replace(`?${params.toString()}`);
    nextTick(() => {
      onClose();
    });
  };

  const handleApplyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(selectedFilters).forEach(([key, value]) => {
      params.delete(key);
      if (!value) return;
      if (key === 'minPrice' && value !== 0) {
        params.append('minPrice', String(value));
      } else if (key === 'maxPrice' && value !== maxPriceData) {
        params.append(key, String(value));
      } else if (key === 'unitSizes' && Array.isArray(value)) {
        value.forEach((item) => params.append(key, String(item.id)));
      } else if (key === 'filters' && typeof value === 'object') {
        Object.values(value).forEach((items) => {
          if (Array.isArray(items))
            items.forEach((elem: IOptions) =>
              params.append(key, String(elem.id)),
            );
        });
      }
    });

    router.replace(`?${params.toString()}`);
    nextTick(() => {
      onClose();
    });
  };

  useEffect(() => {
    if (
      ((filtersData && filtersData.length) ||
        (unitSizesParams && unitSizesParams.length)) &&
      !Object.keys(selectedFilters.filters).length
    ) {
      const currentFilters: Record<number, IOptions[]> = [];
      filterParams?.forEach((item) => {
        filtersData?.forEach((elem, index) => {
          const selectedElement = elem.options.find(
            (i) => String(i.id) === item,
          );
          if (selectedElement) {
            if (!currentFilters[index]) {
              currentFilters[index] = [];
            }
            currentFilters[index].push(selectedElement);
          }
        });
      });

      const unitSizes: IOptions[] =
        unitSizeOptions?.filter((item) =>
          unitSizesParams.includes(String(item.id)),
        ) || [];

      setSelectedFilters((prev) => ({
        ...prev,
        maxPrice: maxPrice ? Number(maxPrice) : maxPriceData ? maxPriceData : 1,
        unitSizes: unitSizes,
        filters: currentFilters,
      }));
    }
  }, [isFetching]);

  return (
    <div className="flex h-full flex-col rounded-2xl">
      <div
        className={twMerge(
          'flex h-11 w-full items-center justify-between rounded-t-2xl p-4',
          titleClassName,
          titleTextClassName,
        )}
      >
        <span className="text-sm font-semibold">Unit Filters</span>
        {haveCloseBtn ? (
          <CloseIcon onClick={onClose} className="cursor-pointer" />
        ) : null}
      </div>
      {isFetching ? (
        <div className="m-auto py-[100px]">
          <Spinner />
        </div>
      ) : (
        <div className="flex max-h-[calc(100vh-168px)] flex-grow flex-col justify-between gap-4 overflow-auto px-4 py-6">
          <div className="flex w-full flex-grow flex-col gap-4">
            <div className="flex w-full flex-col gap-2">
              <span className="text-sm text-gray-600">Unit Price Range</span>
              <RangeSlider
                min={0}
                max={maxPriceData}
                value={[selectedFilters.minPrice, selectedFilters.maxPrice]}
                onInput={handleRangeDrag}
                key="drag-price"
              />
            </div>
            <div className="flex w-full justify-between gap-2">
              <div className="flex w-1/2 flex-col gap-2">
                <span className="text-sm text-gray-600">Minimum</span>
                <div className="flex h-14 items-center justify-between rounded-xl border-[1px] p-4">
                  <input
                    type="text"
                    className="w-full text-base font-medium text-gray-900 outline-none"
                    onChange={(e) => handleChangePrice('minPrice', e)}
                    value={selectedFilters.minPrice || 0}
                  />
                  <div className="w-14">
                    <Dollar />
                  </div>
                </div>
              </div>
              <div className="flex w-1/2 flex-col gap-2">
                <span className="text-sm text-gray-600">Maximum</span>
                <div className="flex h-14 items-center justify-between rounded-xl border-[1px] p-4">
                  <input
                    type="text"
                    className="w-full text-base font-medium text-gray-900 outline-none"
                    onChange={(e) => handleChangePrice('maxPrice', e)}
                    value={selectedFilters.maxPrice || 0}
                  />
                  <div className="w-14">
                    <Dollar />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-2">
              <span className="text-sm text-gray-600">Unit Size</span>
              <SelectWrapper
                isClearable={false}
                controlClassname="py-0 !min-h-[56.18px] bg-white"
                placeholder="Select Unit Sizes"
                components={{ Option }}
                closeMenuOnSelect={false}
                options={unitSizeOptions}
                isMulti={true}
                value={selectedFilters.unitSizes}
                onChange={(e) => handleChangeFilterData('unitSizes', e)}
              />
            </div>
            {!!filtersData &&
              !!filtersData.length &&
              filtersData.reverse().map((filter, index) => (
                <div
                  className="flex w-full flex-col gap-2"
                  key={`${filter.name}`}
                >
                  <span className="text-sm text-gray-600">{filter.name}</span>
                  {filter.filterOptions.length > 2 ? (
                    <div>
                      <SelectWrapper
                        isClearable={false}
                        placeholder={`Select ${filter.name}`}
                        options={filter.options}
                        components={{ Option }}
                        closeMenuOnSelect={false}
                        controlClassname="py-0 !min-h-[56.18px] bg-white"
                        value={
                          selectedFilters.filters?.[index] === undefined
                            ? null
                            : selectedFilters.filters[index]
                        }
                        isMulti={true}
                        customHandleChange={(e) =>
                          handleChangeFilterData('filters', e, index)
                        }
                      />
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      {!!filter.options &&
                        !!filter.options.length &&
                        filter.options.map((option) => {
                          const isSelected = selectedFilters.filters?.[
                            index
                          ]?.find((item) => item.id === option.id);

                          return (
                            <div
                              key={`${option.label}-${option.key}`}
                              onClick={() =>
                                handleChangeFilterData(
                                  'filters',
                                  isSelected
                                    ? (
                                        selectedFilters.filters?.[index] || []
                                      ).filter((item) => item.id !== option.id)
                                    : [
                                        ...(selectedFilters.filters?.[index] ||
                                          []),
                                        option,
                                      ],
                                  index,
                                )
                              }
                              className={twMerge(
                                'flex h-[58px] w-[50%] cursor-pointer items-center justify-center rounded-xl border-[1px] text-sm font-semibold text-blue-sky-dark',
                                isSelected
                                  ? 'border-2 border-blue-sky-dark'
                                  : 'bg-white',
                              )}
                            >
                              {option.label}
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}
      <div className="flex w-full justify-end gap-4 rounded-b-2xl bg-white px-6 pb-6 pt-4">
        <Button
          type="button"
          className="h-12 w-[88px] cursor-pointer rounded-xl border-[1px] border-blue-sky-dark bg-white text-sm text-blue-sky-dark hover:shadow-semibold"
          onClick={handleResetFilters}
        >
          Reset
        </Button>
        <Button
          type="button"
          className="h-12 w-[100px] cursor-pointer rounded-xl border-blue-sky-dark bg-blue-sky-dark text-sm font-semibold text-white hover:shadow-semibold"
          onClick={handleApplyFilters}
        >
          Apply
        </Button>
      </div>
    </div>
  );
};

export default FiltersForm;
