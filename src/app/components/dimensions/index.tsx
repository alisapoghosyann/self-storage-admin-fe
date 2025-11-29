'use client';
import { Suspense } from 'react';
import { useDimensions } from '@/api/dimensions';
import { useModalState } from '@/hooks/useModalState';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import DimensionsTable from './table';
import DimensionsDrawners from './drawners';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();

  const { data, isFetching: isPending } = useDimensions();

  const dimensionsData = data?.data || [];
  return (
    <>
      <DimensionsDrawners modalState={modalState} toggleModal={toggleModal} />
      <DimensionsTable
        data={isPending ? undefined : data}
        toggleModal={toggleModal}
      />
      {isPending ? <Skeleton /> : dimensionsData.length ? null : <NoData />}
    </>
  );
};

const DimensionsPage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default DimensionsPage;
