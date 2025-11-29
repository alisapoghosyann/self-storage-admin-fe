'use client';
import { Suspense } from 'react';
import { useUnitSizes } from '@/api/unit-sizes';
import { useModalState } from '@/hooks/useModalState';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import UnitSizesTable from './table';
import UnitSizesDrawners from './drawners';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();
  const { data, isFetching: isPending } = useUnitSizes();

  const unitSizesData = data?.data || [];

  return (
    <>
      <UnitSizesDrawners modalState={modalState} toggleModal={toggleModal} />
      <UnitSizesTable
        data={isPending ? undefined : data}
        toggleModal={toggleModal}
      />
      {isPending ? <Skeleton /> : unitSizesData.length ? null : <NoData />}
    </>
  );
};

const UnitSizesPage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default UnitSizesPage;
