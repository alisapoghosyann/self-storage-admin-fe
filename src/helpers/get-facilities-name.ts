export const getFacilitiesName = (
  facilityList?: { facility: { name: string } }[],
  hasMoreFacilities?: boolean,
) => {
  const facilityNames = facilityList
    ?.map((f) => f.facility?.name)
    .filter(Boolean)
    .join(', ');

  return `${facilityNames + (!facilityNames?.length ? 'No facilities' : hasMoreFacilities ? ' and more' : '')}`;
};
