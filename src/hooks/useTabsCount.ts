import { FacilityData } from '@/types/data-types/data';
import { useEffect, useState } from 'react';

interface IUseTabsCount {
  visibleTabs: FacilityData[];
  hiddenTabs: FacilityData[];
}
const getWindowSize = (): number => Math.floor((window.innerWidth - 300) / 107);

export const useTabsCount = (tabs: FacilityData[]): IUseTabsCount => {
  const [tabsCount, setTabsCount] = useState<number>(getWindowSize());

  useEffect(() => {
    window.addEventListener('resize', () => setTabsCount(getWindowSize()));
    return window.removeEventListener('resize', () =>
      setTabsCount(getWindowSize()),
    );
  }, []);

  const visibleTabs = tabs.slice(0, tabsCount);
  const hiddenTabs = tabs.slice(tabsCount);

  return { visibleTabs, hiddenTabs };
};
