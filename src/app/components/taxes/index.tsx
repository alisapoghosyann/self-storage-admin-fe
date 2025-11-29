'use client';
import { Suspense } from 'react';
import { useTaxes } from '@/api/taxes';
import { useModalState } from '@/hooks/useModalState';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import TaxesTable from './table';
import TaxesDrawners from './drawners';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();
  const { data, isFetching: isPending } = useTaxes();

  const taxesData = data?.data || [];
  return (
    <>
      <TaxesDrawners modalState={modalState} toggleModal={toggleModal} />
      <TaxesTable
        data={isPending ? undefined : data}
        toggleModal={toggleModal}
      />
      {isPending ? <Skeleton /> : taxesData.length ? null : <NoData />}
    </>
  );
};

const TaxesPage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default TaxesPage;
