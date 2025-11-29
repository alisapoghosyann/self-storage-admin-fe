'use client';
import { Suspense } from 'react';
import { useModalState } from '@/hooks/useModalState';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import FeesTable from './table';
import FeesDrawners from './drawners';
import { useFees } from '@/api/fees';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();
  const { data: feesData, isPending } = useFees();

  return (
    <>
      <FeesDrawners modalState={modalState} toggleModal={toggleModal} />
      <FeesTable
        data={isPending ? undefined : feesData}
        toggleModal={toggleModal}
      />
      {isPending ? <Skeleton /> : feesData?.data?.length ? null : <NoData />}
    </>
  );
};

const FeesPage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default FeesPage;
