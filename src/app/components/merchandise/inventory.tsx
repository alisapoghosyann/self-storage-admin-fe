import TextField from '@/app/elements/input/input';
import SuffixFt from '@/app/elements/suffix-ft';
import formatNotWholeNumbers from '@/helpers/format-not-whole-numbers';
import getCurrency from '@/helpers/getCurrency';
import { Prices } from '@/types/data-types/merchandise';
import { useFormContext } from 'react-hook-form';

interface InventoryProps {
  idx: number;
  update: (index: number, item: Prices) => void;
  prices: Prices[];
}

const Inventory: React.FC<InventoryProps> = ({ idx, update, prices }) => {
  const {
    register,
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext();
  const fieldPrefix = `prices[${idx}]`;

  const price = prices[idx].price;
  const inventory = prices[idx].inventory;
  const allPrices = getValues('prices');
  const currencyValue = getCurrency();

  const handleInputChange = (
    numericValue: number | string,
    field: keyof Prices,
  ) => {
    update(idx, {
      ...allPrices[idx],
      [field]: numericValue,
    });
    setValue(`${fieldPrefix}.${field}`, numericValue, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <TextField
        {...register(`${fieldPrefix}.price`)}
        placeholder="Merchandise Price"
        id="price"
        label="Merchandise Price"
        isRequired
        error={
          Array.isArray(errors?.prices) && errors.prices[idx]?.price?.message
        }
        withController
        onChange={(e, field) => {
          const value = formatNotWholeNumbers(e.target.value, 1000);
          return !value ? (value === '' ? value : field?.value) : value;
        }}
        suffixIcon={<SuffixFt text={currencyValue} />}
        value={price}
      />
      <TextField
        {...register(`${fieldPrefix}.inventory`)}
        placeholder="Inventory"
        id="inventory"
        label="Inventory"
        isRequired
        error={
          Array.isArray(errors?.prices) &&
          errors.prices[idx]?.inventory?.message
        }
        onChange={(e) => {
          const value = Number(e.target.value);
          if (!isNaN(value) && value <= 1000) {
            handleInputChange(value, 'inventory');
          }
        }}
        value={inventory}
      />
    </div>
  );
};

export default Inventory;
