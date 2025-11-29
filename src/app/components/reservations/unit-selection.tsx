import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import SearchIcon from '@/assets/icons/search.svg';
import FilterIcon from '@/assets/icons/filter.svg';
import { useModalState } from '@/hooks/useModalState';
import FiltersForm from '@/app/reusable/filters';
import Package from './packages';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Spinner from '@/app/reusable/spinner';
import NoData from '@/app/reusable/no-data';
import { useFindRentals } from '@/api/rental/filtered';
import useDebounce from '@/hooks/useDebounce';
import { Text, TextStyle } from '@/app/elements/typography/text';
import getInUseFiltersCount from '@/helpers/get-in-use-filters-count';
import { useGetFacilities } from '@/api/indexed-db/facilities';

const UnitSelection = () => {
  const { modalState, toggleModal } = useModalState();
  const [search, setSearch] = useState('');
  const searchParams = useSearchParams();
  const facility = searchParams.get('facilityId') ?? '';
  const debouncedSearch = useDebounce(search, 2000);
  const { data } = useGetFacilities();
  const facilitites = data?.map((item) => String(item.id));
  const { data: rentals, isPending: isRentalsLoading } = useFindRentals({
    facility,
    name: debouncedSearch || null,
  });

  const onClose = () => {
    toggleModal('filter', !modalState.filter);
  };

  return (
    <div className="relative flex flex-col space-y-4">
      <div className="relative flex items-end justify-between gap-[10px]">
        <TextField
          id="1"
          label="Search"
          suffixIcon={<SearchIcon />}
          suffixIconClassName="w-6 h-6"
          className="w-full"
          onChange={(e) => {
            if (e.target.value.length >= 3) {
              setSearch(e.target.value);
            }
            if (!e.target.value) {
              setSearch('');
            }
          }}
          placeholder="Search Unit ID, package name, type name, amenitites, unit sizes..."
        />
        <Button
          type="button"
          className="flex h-14 items-center justify-center px-3"
          variant="secondary"
          onClick={onClose}
        >
          <FilterIcon />
          <Text
            className="text-primary-600"
            style={TextStyle.BodySmMedium}
            value={getInUseFiltersCount()}
          />
        </Button>
        <div className="absolute left-0 top-[98px] z-[2] w-full rounded-xl bg-white shadow-light">
          {modalState.filter && (
            <FiltersForm
              onClose={onClose}
              haveCloseBtn={true}
              titleTextClassName="text-primary-600"
              titleClassName="border-b"
              selectedFacility={facility ? [facility] : facilitites}
            />
          )}
        </div>
      </div>
      {isRentalsLoading ? (
        <div className="flex items-center justify-center py-24">
          <Spinner />
        </div>
      ) : !rentals?.length ? (
        <NoData />
      ) : (
        rentals?.map((obj) => (
          <Package key={obj.id} data={obj} search={debouncedSearch} />
        ))
      )}
    </div>
  );
};

export default UnitSelection;
