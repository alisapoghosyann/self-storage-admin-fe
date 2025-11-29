import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import GroupTextField from '@/app/elements/group-input/group-input';
import type { PricingItemSingle } from '@/types/data-types/pricing-groups';

interface PricingItemProps {
  index: number;
  remove: (index: number) => void;
  fields: PricingItemSingle[];
  watch: (field: string) => string;
  monthlyCount: number;
  annualCount: number;
}

const PricingItem = ({ index, remove, fields, watch }: PricingItemProps) => {
  const selectedPeriod = watch(`pricingItems.${index}.pricingPeriod`);
  const selectedType = watch(`pricingItems.${index}.pricingPlatform`);

  const getPriceLabel = () => {
    if (selectedPeriod && selectedType) {
      return `${selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)} ${
        selectedType.charAt(0).toUpperCase() + selectedType.slice(1)
      } Price`;
    }
    return 'Price Settings';
  };

  return (
    <div
      key={fields[index].id}
      className="group rounded-xl bg-gray-100 p-[14px]"
    >
      <div className="mb-3 flex w-full items-center justify-between gap-2">
        <Text
          value={getPriceLabel()}
          style={TextStyle.BodySmMedium}
          className="text-gray-600"
        />
        {fields.length > 1 ? (
          <Button
            type="button"
            variant="ghost"
            className="hidden p-0 group-hover:block"
            disabled={fields.length === 1}
            onClick={() => remove(index)}
          >
            <Text
              value="Delete"
              className="text-red-600"
              style={TextStyle.BodySmMedium}
            />
          </Button>
        ) : null}
      </div>
      <GroupTextField index={index} />
    </div>
  );
};

export default PricingItem;
