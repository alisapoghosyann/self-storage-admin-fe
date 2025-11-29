import { useRouter, useSearchParams } from 'next/navigation';
import CloseIcon from '@/assets/icons/close.svg';
import 'react-range-slider-input/dist/style.css';
import SelectWrapper from '@/app/elements/select/select';
import { twMerge } from 'tailwind-merge';
import Button from '@/app/elements/button/button';
import Option from '@/app/elements/select/options';
import SelectFacility from '../facility-select';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { transactionsFiltersList } from '@/constants/data/transactions-filters';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { useMemo } from 'react';

interface IFilterForm {
  onClose: () => void;
  titleClassName: string;
  titleTextClassName: string;
  selectedFacility?: string[] | null;
}

const TransactionsFiltersForm = ({
  onClose,
  titleClassName,
  titleTextClassName,
}: IFilterForm) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const facility = searchParams.getAll('facilityIds') || [];
  const { data: facilities } = useGetFacilities();
  const facilityOptions = useMemo(
    () =>
      facilities
        ?.filter((item) => facility.find((value) => value === String(item.id)))
        .map((facility) => ({
          label: facility.name,
          value: facility.id,
        })),
    [facilities],
  );
  const methods = useForm({
    defaultValues: {
      ...JSON.parse(localStorage.getItem('transactionsFilter') || '{}'),
      facilityIds: facilityOptions,
    },
  });
  const { getValues, reset, control } = methods;

  const handleResetFilters = () => {
    reset();
    const transactionsFiltersList = params
      .toString()
      .split('&')
      .filter(
        (param) => param.includes('startDate') || param.includes('endDate'),
      )
      .join('&');
    router.push(`?${transactionsFiltersList}`);
    onClose();
  };

  const handleApplyFilters = () => {
    const values = getValues();
    Object.keys(values).forEach((key) => {
      if (values[key]?.length) {
        params.delete(key);
        values[key].forEach(({ value }: { value: string }) =>
          params.append(key, value),
        );
      } else {
        params.delete(key);
      }
    });
    router.push(`?${params.toString()}`);
    onClose();
  };

  return (
    <form className="flex h-full flex-col rounded-2xl">
      <FormProvider {...methods}>
        <div
          className={twMerge(
            'flex h-11 w-full items-center justify-between rounded-t-2xl p-4',
            titleClassName,
            titleTextClassName,
          )}
        >
          <span className="text-sm font-semibold">Transaction Filters</span>
          <CloseIcon onClick={onClose} className="cursor-pointer" />
        </div>

        <div className="flex h-full flex-col gap-4 overflow-auto px-4 py-6">
          <SelectFacility
            page="Transactions"
            isMulti
            labelText="Facility(ies)"
          />
          {transactionsFiltersList.map(
            ({ value, label, placeHolder, options }) => (
              <Controller
                key={value}
                name={value}
                control={control}
                defaultValue={options.filter((option) =>
                  params.getAll(value).find((value) => value === option.value),
                )}
                render={({ field }) => {
                  return (
                    <SelectWrapper
                      isMulti
                      closeMenuOnSelect={false}
                      isClearable={false}
                      isSearchable={false}
                      components={{ Option }}
                      value={field.value}
                      controlClassname="py-1 !min-h-14"
                      onChange={(value) => {
                        field.onChange(value);
                      }}
                      label={label}
                      placeholder={placeHolder}
                      options={options}
                    />
                  );
                }}
              />
            ),
          )}
        </div>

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
      </FormProvider>
    </form>
  );
};

export default TransactionsFiltersForm;
