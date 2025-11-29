import TextField from '@/app/elements/input/input';
import SuffixFt from '@/app/elements/suffix-ft';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';
import getCurrency from '@/helpers/getCurrency';
import { Tier } from '@/types/data-types/insurance';
import { ChangeEvent } from 'react';
import {
  ControllerRenderProps,
  FieldValues,
  useFormContext,
} from 'react-hook-form';

interface ContentProps {
  idx: number;
  update: (index: number, item: Tier) => void;
  tiers: Tier[];
}
type TierErrors = {
  coverageAmount?: { message?: string };
  premiumAmount?: { message?: string };
};
const Content: React.FC<ContentProps> = ({ idx, update, tiers }) => {
  const currencyValue = getCurrency();
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const fieldPrefix = `tiers[${idx}]`;

  const handleSizeChange = (
    e: ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<FieldValues, string> | undefined,
  ) => {
    if (field) {
      const value = formatNotWholeNumbers(e.target.value, 10000000);
      const fieldPrefix = field.name.split('.')[1];
      update(idx, {
        ...tiers[idx],
        [fieldPrefix]: value,
      });
      return !value ? (value === '' ? value : field?.value) : value;
    }
  };

  const tierErrors = (errors.tiers as TierErrors[] | undefined)?.[idx];

  return (
    <div className="flex flex-col gap-4">
      <TextField
        {...register(`${fieldPrefix}.coverageAmount`)}
        placeholder="Coverage Amount"
        id="coverageAmount"
        label="Coverage Amount"
        isRequired
        error={tierErrors?.coverageAmount?.message}
        withController
        onChange={handleSizeChange}
        suffixIcon={<SuffixFt text={currencyValue} />}
        value={tiers[idx]?.coverageAmount || ''}
      />
      <TextField
        {...register(`${fieldPrefix}.premiumAmount`)}
        placeholder="Premium Amount"
        id="premiumAmount"
        label="Premium Amount"
        isRequired
        withController
        error={tierErrors?.premiumAmount?.message}
        onChange={handleSizeChange}
        value={tiers[idx]?.premiumAmount || ''}
        suffixIcon={<SuffixFt text={currencyValue} />}
      />
    </div>
  );
};

export default Content;
