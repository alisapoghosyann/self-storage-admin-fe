'use client';
import { Suspense } from 'react';
import { useModalState } from '@/hooks/useModalState';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import MerchandisesTable from './table';
import MerchandiseDrawners from './drawners';
import { useMerchandise } from '@/api/merchandise';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();
  const { data, isFetching: isPending } = useMerchandise({});
  const merchandise = data?.data || [];

  return (
    <>
      <MerchandiseDrawners modalState={modalState} toggleModal={toggleModal} />
      <MerchandisesTable
        data={isPending ? undefined : data}
        toggleModal={toggleModal}
      />
      {isPending ? <Skeleton /> : merchandise.length ? null : <NoData />}
    </>
  );
};

const MerchandisePage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default MerchandisePage;
