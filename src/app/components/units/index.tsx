'use client';
import { Suspense } from 'react';
import { useUnits } from '@/api/units';
import { useModalState } from '@/hooks/useModalState';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import UnitsDrawners from './drawners';
import UnitsTable from './table';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();
  const { data, isFetching: isPending } = useUnits();
  const unitsData = data?.data || [];

  return (
    <>
      <UnitsDrawners modalState={modalState} toggleModal={toggleModal} />
      <UnitsTable toggleModal={toggleModal} />
      {isPending ? <Skeleton /> : unitsData.length ? null : <NoData />}
    </>
  );
};

const UnitPage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default UnitPage;
