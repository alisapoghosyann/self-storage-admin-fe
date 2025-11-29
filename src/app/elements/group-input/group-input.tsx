import React, { ChangeEvent } from 'react';
import TextField from '../input/input';
import { Text, TextStyle } from '../typography/text';
import {
  ControllerRenderProps,
  FieldPath,
  FieldValues,
  useFormContext,
} from 'react-hook-form';
import RadioInput from '../input/radio-input';
import { PricingItemSingle } from '@/types/data-types/pricing-groups';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';

interface FormData {
  pricingItems: PricingItemSingle[];
}

interface GroupTextFieldProps {
  index: number;
}

const GroupTextField: React.FC<GroupTextFieldProps> = ({ index }) => {
  const {
    register,
    watch,
    formState: { errors },
    setValue,
    getValues,
    trigger,
  } = useFormContext<FormData>();
  const selectedPeriod = watch(`pricingItems.${index}.pricingPeriod`);
  const selectedType = watch(`pricingItems.${index}.pricingPlatform`);

  const getErrorMessage = (
    field: keyof PricingItemSingle,
  ): string | undefined => {
    return errors?.pricingItems?.[index]?.[field]?.message || undefined;
  };
  const handlePriceChange = (
    e: ChangeEvent<HTMLInputElement>,
    field?: ControllerRenderProps<FieldValues, string>,
  ) => {
    const value = formatNotWholeNumbers(e.target.value);
    return !value ? (value === '' ? value : field?.value) : value;
  };

  const setPairAvailabilityError = (
    newValue: string,
    pathToElement: FieldPath<FormData>,
  ): void => {
    setValue(pathToElement, newValue, {
      shouldValidate: true,
    });
    const pricingItems = getValues('pricingItems');
    pricingItems.forEach((_, i) => {
      const pricingPeriod = getValues(`pricingItems.${i}.pricingPeriod`);
      const pricingPlatform = getValues(`pricingItems.${i}.pricingPlatform`);

      if (pricingPeriod && pricingPlatform) {
        trigger(`pricingItems.${i}.pricingPeriod`);
        trigger(`pricingItems.${i}.pricingPlatform`);
      }
    });
  };

  const hasTwoMatchingPricingPeriods = (targetPeriod: string): boolean => {
    const selectedPricingPeriods = getValues('pricingItems')
      ?.filter(
        (item) => item.pricingPeriod && item.pricingPeriod === targetPeriod,
      )
      .map((item) => item.pricingPeriod);
    return (
      selectedPricingPeriods?.length == 2 && selectedPeriod !== targetPeriod
    );
  };

  return (
    <div className="flex max-w-[477px] flex-col gap-3">
      <div className="flex flex-col items-center gap-1">
        <div className="flex w-full gap-4">
          <RadioInput
            id={`pricingItems.${index}.pricingPeriod.monthly`}
            label="Monthly"
            className={`${hasTwoMatchingPricingPeriods('monthly') ? 'cursor-not-allowed opacity-70' : ''}`}
            labelClassName={`${hasTwoMatchingPricingPeriods('monthly') ? 'cursor-not-allowed' : ''}`}
            value="monthly"
            disabled={hasTwoMatchingPricingPeriods('monthly')}
            {...register(`pricingItems.${index}.pricingPeriod`)}
            checked={selectedPeriod === 'monthly'}
            onChange={() =>
              setPairAvailabilityError(
                'monthly',
                `pricingItems.${index}.pricingPeriod`,
              )
            }
            hasError={
              !!getErrorMessage('pricingPeriod') && selectedPeriod === 'monthly'
            }
          />
          <input
            type="hidden"
            id={`pricingItems.${index}.currency`}
            {...register(`pricingItems.${index}.currency`)}
            value="USD"
          />

          <RadioInput
            id={`pricingItems.${index}.pricingPeriod.annual`}
            label="Annual"
            value="annual"
            className={`${hasTwoMatchingPricingPeriods('annual') ? 'cursor-not-allowed opacity-70' : ''}`}
            labelClassName={`${hasTwoMatchingPricingPeriods('annual') ? 'cursor-not-allowed' : ''}`}
            {...register(`pricingItems.${index}.pricingPeriod`)}
            checked={selectedPeriod === 'annual'}
            disabled={hasTwoMatchingPricingPeriods('annual')}
            onChange={() =>
              setPairAvailabilityError(
                'annual',
                `pricingItems.${index}.pricingPeriod`,
              )
            }
            hasError={
              !!getErrorMessage('pricingPeriod') && selectedPeriod === 'annual'
            }
          />
        </div>
        <Text
          style={TextStyle.BodySmallRegular}
          value={getErrorMessage('pricingPeriod') || ''}
          className="text-red-600"
        />
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="flex w-full gap-4">
          <RadioInput
            id={`pricingItems.${index}.pricingPlatform.store`}
            label="Store"
            value="store"
            {...register(`pricingItems.${index}.pricingPlatform`)}
            checked={selectedType === 'store'}
            onChange={() =>
              setPairAvailabilityError(
                'store',
                `pricingItems.${index}.pricingPlatform`,
              )
            }
            hasError={
              !!getErrorMessage('pricingPlatform') && selectedType === 'store'
            }
          />
          <RadioInput
            id={`pricingItems.${index}.pricingPlatform.web`}
            label="Web"
            value="web"
            {...register(`pricingItems.${index}.pricingPlatform`)}
            onChange={() =>
              setPairAvailabilityError(
                'web',
                `pricingItems.${index}.pricingPlatform`,
              )
            }
            checked={selectedType === 'web'}
            hasError={
              !!getErrorMessage('pricingPlatform') && selectedType === 'web'
            }
          />
        </div>
        <Text
          style={TextStyle.BodySmallRegular}
          value={getErrorMessage('pricingPlatform') || ''}
          className="text-red-600"
        />
      </div>
      <div className="col-span-2">
        <TextField
          id={`pricingItems.${index}.price`}
          placeholder="Set Value"
          {...register(`pricingItems.${index}.price`)}
          error={getErrorMessage('price')}
          onChange={handlePriceChange}
          withController
        />
      </div>
    </div>
  );
};

export default GroupTextField;
