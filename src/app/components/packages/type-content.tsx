import TextField from '@/app/elements/input/input';
import { Controller, useFormContext } from 'react-hook-form';
import SelectWrapper from '@/app/elements/select/select';
import { Text, TextStyle } from '@/app/elements/typography/text';
import CustomCheckbox from '@/app/reusable/checkbox/checkbox';
import { ChangeEvent } from 'react';
import Option from '@/app/elements/select/options';
import { useFindUnits } from '@/api/units/find';
import { useUnitsLazy } from '@/api/units/lazy';
import Spinner from '@/app/reusable/spinner';
import { TypeName } from '@/types/data-types/packages';
import { twMerge } from 'tailwind-merge';
import getCurrency from '@/helpers/getCurrency';

interface ContentProps {
  idx: number;
  update: (index: number, item: TypeName) => void;
  fetchNextPageProp?: () => void;
}
type TypeError = {
  exampleUnit?: { value: { message?: string } };
};
const Content: React.FC<ContentProps> = ({
  idx,
  update,
  fetchNextPageProp,
}) => {
  const currencyValue = getCurrency();
  const methods = useFormContext();
  const {
    watch,
    register,
    formState: { errors },
    setValue,
  } = methods;

  const fieldPrefix = `typeName[${idx}]`;

  const handleCheckboxChange = (checked: boolean) => {
    if (checked) {
      setValue(`${fieldPrefix}.units`, [...findUnitsDataOptions]);
    } else {
      setValue(`${fieldPrefix}.units`, []);
    }
  };

  const selectedUnit = watch(`${fieldPrefix}.exampleUnit`);
  const facility = watch('facilityIds').value;
  const dimensionId = watch('unitDimension').value;

  const {
    data: unit,
    isLoading: isLoadingUnits,
    error: unitsError,
    fetchNextPage,
    isFetchingNextPage,
  } = useUnitsLazy({ facility, dimensionId });
  const unitsDataOptions = unit?.pages.flatMap((page) => page.data);

  const unitOptions =
    unitsDataOptions?.map((unit) => ({
      value: Number(unit.id),
      label: unit.name,
    })) || [];

  const selectedUnitData = unitsDataOptions?.find(
    (unit) => unit.id === Number(selectedUnit?.value),
  );

  const { data: unitsData, isFetching: isLoadingFind } = useFindUnits({
    pricingGroupId: selectedUnitData?.pricingGroupId ?? null,
    facilityId: watch('facilityIds').value,
    dimensionId: selectedUnitData?.unitDimensionsId ?? null,
    filters:
      selectedUnitData?.filters?.map((filter) => filter.filter?.id) ?? [],
  });

  const findUnitsDataOptions =
    unitsData?.map((unit) => ({
      value: Number(unit.id),
      label: unit.name,
    })) || [];

  const typeError = (errors.typeName as TypeError[] | undefined)?.[idx];

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const updatedValue = e.target.value;
    if (updatedValue.length > 50) {
      const typeName = watch(fieldPrefix).typeName;
      update(idx, {
        ...watch(fieldPrefix),
      });

      setValue(`${fieldPrefix}.typeName`, typeName);
    } else {
      update(idx, {
        ...watch(fieldPrefix),
        typeName: updatedValue,
      });

      setValue(`${fieldPrefix}.typeName`, updatedValue);
    }
  };

  const isChecked = watch(`${fieldPrefix}.units`)
    ? watch(`${fieldPrefix}.units`).length == findUnitsDataOptions.length
    : false;

  return (
    <div>
      <div className="flex max-w-[550px] flex-col gap-4">
        <TextField
          {...register(`${fieldPrefix}.typeName`)}
          placeholder="Type Name"
          maxLength={50}
          id="typeName"
          label="Type Name"
          isRequired
          error={
            Array.isArray(errors?.typeName) &&
            errors.typeName[idx]?.typeName?.message
              ? errors.typeName[idx].typeName.message
              : undefined
          }
          onChange={handleInputChange}
        />
        <Controller
          {...register(`${fieldPrefix}.exampleUnit`)}
          defaultValue={null}
          render={({ field }) => (
            <SelectWrapper
              {...field}
              hideSelectedOptions
              isClearable={false}
              closeMenuOnSelect={false}
              placeholder="Example Unit"
              controlClassname="py-0 !min-h-[56.18px] bg-white"
              label="Example Unit"
              isRequired
              isLoading={isLoadingUnits || isFetchingNextPage}
              options={unitOptions}
              hasMore={true}
              onChange={(selected) => {
                field.onChange(selected);

                const selectedUnitData = unitsDataOptions?.find(
                  (unit) =>
                    unit.id === Number((selected as { id: number })?.id),
                );

                update(idx, {
                  ...watch(fieldPrefix),
                  exampleUnit: selected,
                });

                setValue(`${fieldPrefix}.exampleUnit`, selected);
                setValue(`${fieldPrefix}.excludedUnits`, []);

                if (selectedUnitData) {
                  const price =
                    selectedUnitData.pricingGroup?.pricing?.[0]?.price ?? 0;
                  setValue(`${fieldPrefix}.price`, Number(price).toFixed(2));
                  update(idx, {
                    ...watch(fieldPrefix),
                    price: Number(price).toFixed(2),
                  });
                  const filterIds = selectedUnitData?.filters?.map(
                    (filter) => filter.filter?.id,
                  );
                  setValue(`${fieldPrefix}.filterIds`, filterIds || []);
                  update(idx, {
                    ...watch(fieldPrefix),
                    filterIds,
                  });
                } else {
                  setValue(`${fieldPrefix}.price`, 0);
                  update(idx, {
                    ...watch(fieldPrefix),
                    price: 0,
                  });
                  setValue(`${fieldPrefix}.filterIds`, []);
                  update(idx, {
                    ...watch(fieldPrefix),
                    filterIds: [],
                  });
                }
              }}
              loadMore={fetchNextPage || fetchNextPageProp}
              error={
                unitsError?.message ||
                (errors?.typeName && typeError?.exampleUnit?.value?.message)
              }
            />
          )}
        />
        {selectedUnitData && (
          <div className="w-full rounded-2xl border bg-white px-3 py-4">
            <div className="mb-1 flex pb-1">
              <Text
                className="mr-1 text-gray-600"
                style={TextStyle.BodyBaseLargeMedium}
                value="Pricing Group: "
              />
              <Text
                className="text-gray-900"
                style={TextStyle.BodyBaseLargeMedium}
                value={selectedUnitData.pricingGroup?.name}
              />
            </div>

            {selectedUnitData.pricingGroup?.pricing?.map((opt, key) => {
              return (
                <div className="mb-1 flex pb-1" key={key}>
                  <Text
                    className="mr-1 capitalize text-gray-600"
                    style={TextStyle.BodyBaseLargeMedium}
                    value={`${opt.pricingPeriod} ${opt.pricingPlatform} Price:`}
                  />
                  <Text
                    className="text-gray-900"
                    style={TextStyle.BodyBaseLargeMedium}
                    value={`${currencyValue}${opt.price}`}
                  />
                </div>
              );
            })}

            <div
              className={twMerge(
                'flex',
                selectedUnitData.filters ? 'mb-2 border-b pb-2' : '',
              )}
            >
              <Text
                className="mr-1 text-gray-600"
                style={TextStyle.BodyBaseLargeMedium}
                value="Base Price: "
              />
              <Text
                className="text-gray-900"
                style={TextStyle.BodyBaseLargeMedium}
                value={`${currencyValue}${selectedUnitData.pricingGroup.basePrice}`}
              />
            </div>
            {selectedUnitData.filters ? (
              <>
                {selectedUnitData.filters?.map((filter, idx) => (
                  <div key={idx} className="my-2 flex items-start">
                    <Text
                      className="mt-2 text-gray-600"
                      style={TextStyle.BodyBaseLargeMedium}
                      value={`${filter.filter.name}:`}
                    />
                    <div className="ml-2 flex flex-wrap gap-2">
                      {filter.selectedOptions?.map((opt, key) => {
                        return (
                          <Text
                            key={key}
                            className="rounded-lg bg-gray-50 p-2 text-gray-600"
                            style={TextStyle.BodySmMedium}
                            value={opt?.name ?? ''}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </>
            ) : null}
          </div>
        )}
        {Array.isArray(unitsData) && !!unitsData.length ? (
          <div className="my-4">
            <Text
              style={TextStyle.BodySmSemiBold}
              className="mb-2 text-gray-600"
              value={`${unitsData?.length} ${unitsData.length == 1 ? 'unit' : 'units'} 
                    found with matching criteria (Dimension, Price,
                    ${selectedUnitData?.filters?.map((filter) => filter.filter?.name).join(', ')}).`}
            />

            <div className="flex items-center gap-2">
              <CustomCheckbox
                enabled={isChecked}
                onChange={handleCheckboxChange}
              />

              <Text
                style={TextStyle.BodySmMedium}
                className="font-normal text-gray-900"
                value={`Select ${unitsData.length == 1 ? '' : 'all'} ${unitsData?.length} ${unitsData.length == 1 ? 'unit' : 'units'} for this package type`}
              />
            </div>
            {!isChecked && (
              <div className="mt-2">
                <Controller
                  {...register(`${fieldPrefix}.excludedUnits`)}
                  defaultValue={[]}
                  render={({ field }) => (
                    <SelectWrapper
                      {...field}
                      isMulti
                      hideSelectedOptions
                      isClearable={false}
                      components={{ Option }}
                      closeMenuOnSelect={false}
                      placeholder="Select Units to Exclude"
                      controlClassname="py-0 !min-h-[56.18px] bg-white"
                      options={findUnitsDataOptions}
                      isLoading={isLoadingFind}
                      onChange={(excluded) => {
                        field.onChange(excluded);
                        const excludedIds = excluded.map((unit) => unit.value);
                        const filteredUnits = findUnitsDataOptions.filter(
                          (unit) => !excludedIds.includes(unit.value),
                        );
                        setValue(`${fieldPrefix}.units`, filteredUnits);
                      }}
                    />
                  )}
                />
              </div>
            )}
          </div>
        ) : (
          <Text
            style={TextStyle.BodySmSemiBold}
            className="mb-2 text-gray-600"
            value={
              'No unit found with matching criteria (Dimension, Price' +
              `${selectedUnitData?.filters?.length ? ',' : ''}
              ${selectedUnitData?.filters?.map((filter) => filter.filter?.name).join(', ')}).`
            }
          />
        )}
        {isLoadingFind && (
          <div className="flex items-center justify-center">
            <Spinner />
          </div>
        )}
      </div>
    </div>
  );
};

export default Content;
