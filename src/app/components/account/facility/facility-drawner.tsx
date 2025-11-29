'use client';
import { useState, useEffect } from 'react';
import Button from '@/app/elements/button/button';
import Drawner from '@/app/reusable/drawner/drawner';
import { Text, TextStyle } from '@/app/elements/typography/text';
import LocationIcon from '@/assets/icons/facility.svg';
import {
  useSaveFacilities,
  useGetFacilities,
  useGetAllFacilitiesFromDB,
  useSaveAllFacilitiesToDB,
} from '@/api/indexed-db/facilities';
import { toast } from 'react-toastify';
import FacilitySearch from './facility-search';
import AlphabetFilter from './alphabet-filter';
import DrawerFooter from './facility-footer';
import FacilityList from './facility-list';
import { ALPHABET } from '@/constants/data/facility';
import { useSearchParams } from 'next/navigation';
import { useFacilities } from '@/api/facilities/lazy';
import Spinner from '@/app/reusable/spinner';
import { FacilitiesResponse } from '@/types/data-types/facilities';
import useDebounce from '@/hooks/useDebounce';

interface Facility {
  id: number;
  name: string;
  selected?: boolean;
}

const FacilityDrawer = () => {
  const [search, setSearch] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedFacilities, setSelectedFacilities] = useState<Facility[]>([]);
  const searchParams = useSearchParams();
  const debouncedSearch = useDebounce(search, 1500);

  const { data: initialSelectedFacilities } = useGetFacilities();
  const { data: cachedAllFacilities, isFetching } = useGetAllFacilitiesFromDB();
  const { mutateAsync: saveAllFacilitiesToDB } = useSaveAllFacilitiesToDB();
  const { mutateAsync: saveFacilities } = useSaveFacilities();
  const shouldFetchFromApi = !cachedAllFacilities?.length && !isFetching;

  const { data: fetchedData, isFetching: isPending } = useFacilities(
    {
      search: debouncedSearch,
      IsAllData: false,
    },
    shouldFetchFromApi,
  );

  const facilities: Facility[] = search
    ? (fetchedData as FacilitiesResponse)?.data || []
    : cachedAllFacilities || [];

  useEffect(() => {
    if (!cachedAllFacilities?.length) {
      saveAllFacilitiesToDB(fetchedData?.data || []);
    }
    if (initialSelectedFacilities?.length) {
      setSelectedFacilities(initialSelectedFacilities);
    } else if (fetchedData?.data?.length) {
      setSelectedFacilities(fetchedData?.data);
      saveFacilities(fetchedData?.data);
    }
  }, [cachedAllFacilities, fetchedData]);

  useEffect(() => {
    if (initialSelectedFacilities && facilities?.length) {
      const outdatedFacilities = initialSelectedFacilities.filter(
        (f) => !facilities.some((facility) => facility.id === f.id),
      );
      if (outdatedFacilities?.length > 0) {
        const updated = selectedFacilities.filter(
          (f) => !outdatedFacilities.some((outdated) => outdated.id === f.id),
        );
        setSelectedFacilities(updated);
        saveFacilities(updated);
      }
    }

    if (initialSelectedFacilities?.length) {
      setSelectedFacilities(initialSelectedFacilities);
    } else if (facilities?.length) {
      setSelectedFacilities(facilities);
      saveFacilities(facilities);
    }
  }, [initialSelectedFacilities, facilities]);

  const sortedFacilities = facilities
    ? [...facilities].sort((a, b) => a.name.localeCompare(b.name))
    : [];

  const groupedFacilities = ALPHABET.reduce(
    (acc, letter) => {
      const filtered = sortedFacilities.filter((facility) =>
        facility.name.toUpperCase().startsWith(letter),
      );
      if (filtered?.length) acc[letter] = filtered;
      return acc;
    },
    {} as Record<string, Facility[]>,
  );

  const handleSearch = (value: string) => setSearch(value);

  const toggleFacility = (facility: Facility) => {
    setSelectedFacilities((prev) => {
      const exists = prev.find((f) => f.id === facility.id);
      return exists
        ? prev.filter((f) => f.id !== facility.id)
        : [...prev, facility];
    });
  };

  const toggleSelectAll = () => {
    const isAllSelected = facilities?.every((facility) =>
      selectedFacilities.some((f) => f?.id === facility?.id),
    );
    setSelectedFacilities((prev) => {
      if (isAllSelected)
        return prev.filter(
          (f) => !facilities?.some((facility) => facility.id === f.id),
        );
      const newSelections = facilities?.filter(
        (facility) => !prev.some((f) => f?.id === facility?.id),
      );
      return newSelections ? [...prev, ...newSelections] : [...prev];
    });
  };

  const handleToggleDrawner = () => setIsDrawerOpen((prev) => !prev);

  const handleSave = async () => {
    try {
      await saveFacilities(selectedFacilities);
      const params = new URLSearchParams(searchParams);
      params.delete('tab');
      setSearch('');
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState({}, '', newUrl);
      handleToggleDrawner();
      localStorage.removeItem('reservationForm');
      toast.success('Facilities selected successfully');
    } catch {
      toast.error('Failed to save facilities');
    }
  };

  const selectedCount =
    selectedFacilities?.length || initialSelectedFacilities?.length || 0;
  const selectedLabel = `${selectedCount}/${facilities?.length} facilit${selectedCount === 1 ? 'y' : 'ies'}`;

  return (
    <>
      <Button onClick={handleToggleDrawner} variant="secondary">
        <div className="flex items-center justify-between">
          <div className="flex-[0.2]">
            <LocationIcon />
          </div>
          {isPending ? (
            <Spinner />
          ) : (
            <div className="flex flex-[0.8] items-center justify-between gap-3 rounded-lg bg-gray-50 px-2 py-[7px]">
              <Text
                value={selectedLabel}
                style={TextStyle.BodySmallMedium}
                className="leading-[17px] text-gray-500"
              />
            </div>
          )}
        </div>
      </Button>
      <Drawner
        onClose={handleToggleDrawner}
        value="Select Facility(ies)"
        isOpen={isDrawerOpen}
        position="left"
      >
        <div className="flex h-full flex-col justify-between">
          <div className="max-w-[388px] flex-1">
            <FacilitySearch search={search} onSearch={handleSearch} />
            <AlphabetFilter groupedFacilities={groupedFacilities} />
            <FacilityList
              isFetching={isPending}
              groupedFacilities={groupedFacilities}
              selectedFacilities={
                selectedFacilities || initialSelectedFacilities
              }
              facilitiesLength={facilities?.length}
              toggleFacility={toggleFacility}
              toggleSelectAll={toggleSelectAll}
            />
          </div>
          <DrawerFooter
            handleSave={handleSave}
            selectedFacilities={selectedFacilities || initialSelectedFacilities}
          />
        </div>
      </Drawner>
    </>
  );
};

export default FacilityDrawer;
