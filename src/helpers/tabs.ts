import { FacilityData } from '@/types/data-types/data';

const findTabById = (
  searchId: number,
  tabs: FacilityData[],
): FacilityData | undefined => {
  const searchTab = tabs?.find(({ id }) => id === searchId);
  return searchTab;
};
const findTabByName = (
  searchName: string,
  tabs: FacilityData[],
): FacilityData | undefined => {
  const searchTab = tabs?.find(
    ({ name }) => name.toLowerCase() === searchName.toLowerCase(),
  );
  return searchTab;
};

export { findTabById, findTabByName };
