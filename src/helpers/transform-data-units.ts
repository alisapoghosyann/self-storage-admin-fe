import { UnitData, UnitFormValues } from '@/types/data-types/units';

export const transformUnitDataToFormValues = (unitData?: UnitData[]) => {
  if (!unitData || !unitData.length) return {} as UnitFormValues;
  const unitObject = unitData[0];
  const facility = {
    value: Number(unitObject.facility.id),
    label: unitObject.facility.name,
  };

  const pricingGroup = {
    value: String(unitObject.pricingGroup.id),
    label: unitObject.pricingGroup.name,
  };

  const unitDimensions = {
    value: String(unitObject?.unitDimensions?.id),
    label: `${unitObject?.unitDimensions?.x}x${unitObject?.unitDimensions?.y}x${unitObject?.unitDimensions?.z}`,
  };

  const filters: Record<string, object | null> = unitObject.filters.reduce(
    (acc, filter) => {
      const selectedOptions = filter?.selectedOptions?.map((opt) => ({
        value: String(opt?.id),
        label: opt?.name,
      }));

      acc[String(filter?.filter?.id)] = filter?.filter?.allowMultipleOptions
        ? selectedOptions
        : selectedOptions[0] || null;

      return acc;
    },
    {} as Record<
      string,
      | { value: string; label: string }[]
      | { value: string; label: string }
      | null
    >,
  );

  const formValues = {
    name: unitObject.name || '',
    facilityIds: facility,
    pricingGroupId: pricingGroup,
    rentable: unitObject.rentable,
    width: unitObject.doorWidth,
    height: unitObject.doorHeight,
    unitDimensionsId: unitDimensions,
    filters,
  };

  return formValues;
};
