'use client';
import Dropdown from '@/app/reusable/popover/dropdown';
import { Tab, TabGroup, TabList } from '@headlessui/react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { Text, TextStyle } from '../typography/text';
import IconDown from '@/assets/icons/chevron-down.svg';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import Tooltip from '@/app/reusable/tooltip/tooltip';
import { useTabsCount } from '@/hooks/useTabsCount';
import { FacilityData } from '@/types/data-types/data';

interface TabsProps {
  className?: string;
}

const All = { name: 'All', id: 0 };
const getFacilities = () => {
  const { data: facilities } = useGetFacilities();
  const tabs: FacilityData[] =
    facilities?.flatMap(({ name, id }) => ({ name, id })) || [];

  return tabs;
};
const getParametrs = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || '';
  const params = new URLSearchParams(searchParams.toString());
  const path = usePathname();
  const dontHaveAll = path === '/dashboard/insurances-policy';

  return { router, searchParams, tab, params, dontHaveAll };
};

const Tabs = ({ className }: TabsProps) => {
  const tabs: FacilityData[] = getFacilities();
  const { router, searchParams, tab, params, dontHaveAll } = getParametrs();

  const returnResult = (searchTab?: FacilityData) =>
    searchTab ? searchTab : dontHaveAll ? tabs[0] : All;
  const findTabById = (searchId: number): FacilityData => {
    const searchTab = tabs?.find(({ id }) => id === searchId);
    return returnResult(searchTab);
  };
  const findTabByName = (searchName: string): FacilityData => {
    const searchTab = tabs?.find(
      ({ name }) => name.toLowerCase() === searchName.toLowerCase(),
    );
    return returnResult(searchTab);
  };
  const handleChange = useCallback(
    (id: number) => {
      const currentTab = findTabById(id);
      if (currentTab.id === All.id) params.delete('tab');
      else {
        if (currentTab.name !== params.get('tab')) {
          params.set('page', '1');
          params.set('pageSize', '10');
        }
        params.set('tab', currentTab.name);
      }

      router.replace(`?${params.toString()}`);
      setSelectedTab(currentTab);
    },
    [router, searchParams, tabs],
  );

  const defaultTab = findTabByName(tab);

  const [selectedTab, setSelectedTab] = useState(defaultTab);
  useEffect(() => {
    const updatedTab = findTabByName(tab);
    setSelectedTab(updatedTab);
  }, [tab]);

  const isSelected = useCallback(
    (id: number): boolean => {
      return selectedTab.id === id;
    },
    [selectedTab?.id, defaultTab],
  );
  const { visibleTabs, hiddenTabs } = useTabsCount(tabs);

  useEffect(() => handleChange(defaultTab?.id), [dontHaveAll]);

  const LinkTab = ({ id, name }: FacilityData) => (
    <Tab
      key={id}
      id={`${name}-${id}`}
      className={twMerge(
        'max-w-[300px] whitespace-nowrap px-4 py-2 text-base',
        'focus:outline-none',
        isSelected(id)
          ? 'font-semibold text-primary-600'
          : 'font-medium text-gray-500',
      )}
      onClick={() => handleChange(id)}
    >
      {name}
    </Tab>
  );

  const renderTabs = () => (
    <div className="flex w-[calc(100vw-300px)] items-center justify-between">
      <div className="flex">
        {!!visibleTabs?.length && (
          <>
            {dontHaveAll ? null : (
              <Tooltip
                message={`Users from ${tabs?.length} facilities. To see all facilities, update facility selection from the side panel.`}
                tooltipClassName="max-h-[70px] w-[350px]"
                textClassName="text-center"
              >
                <LinkTab id={All.id} name={All.name} />
              </Tooltip>
            )}
            {visibleTabs.map(({ id, name }) => {
              return <LinkTab id={id} name={name} key={id} />;
            })}
          </>
        )}
      </div>

      <div>
        {hiddenTabs?.length > 0 && (
          <div className="flex cursor-pointer items-center justify-center">
            <Dropdown
              poper={
                <div className="flex items-center gap-1">
                  <Text
                    style={TextStyle.BodyBaseLargeSemibold}
                    value="More"
                    className={twMerge(
                      'text-gray-500',
                      hiddenTabs.find(({ id }) => isSelected(id))
                        ? 'font-semibold text-primary-600'
                        : 'font-medium text-gray-500',
                    )}
                  />
                  <IconDown />
                </div>
              }
              items={hiddenTabs.map(({ name: title }) => ({ title }))}
              onClick={(title) => {
                const selectedTab = findTabByName(title);
                handleChange(selectedTab.id);
              }}
              position="bottom"
              btnClassName="text-gray-500"
            />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <TabGroup>
      <TabList className={twMerge('flex', className)}>{renderTabs()}</TabList>
    </TabGroup>
  );
};

export default Tabs;
