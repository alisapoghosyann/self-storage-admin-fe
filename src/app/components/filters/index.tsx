'use client';
import { useFilters } from '@/api/filters';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import { Suspense } from 'react';
import Spinner from '@/app/reusable/spinner';
import NoData from '@/app/reusable/no-data';
import FiltersTable from './table';
import { useModalState } from '@/hooks/useModalState';
import FilterDrawner from './drawner';

const FilterContent = () => {
  const { modalState, toggleModal } = useModalState();
  const { data, isPending } = useFilters();
  const filterData = data?.data || [];

  return (
    <>
      <FilterDrawner modalState={modalState} toggleModal={toggleModal} />
      <FiltersTable
        toggleModal={toggleModal}
        data={isPending ? undefined : data}
      />
      {isPending ? <Skeleton /> : filterData.length ? null : <NoData />}
    </>
  );
};

const FilterPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <FilterContent />
    </Suspense>
  );
};

export default FilterPage;
