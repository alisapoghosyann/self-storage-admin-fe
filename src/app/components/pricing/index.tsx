'use client';
import { Suspense } from 'react';
import { useModalState } from '@/hooks/useModalState';
import { usePricingGroups } from '@/api/pricing-group';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import PricingDrawners from './drawners';
import PricingTable from './table';
import Spinner from '@/app/reusable/spinner';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();

  const { data, isFetching: isPending } = usePricingGroups();

  const pricingData = data?.data || [];

  return (
    <>
      <PricingDrawners modalState={modalState} toggleModal={toggleModal} />
      <PricingTable
        data={isPending ? undefined : data}
        toggleModal={toggleModal}
      />
      {isPending ? <Skeleton /> : pricingData.length ? null : <NoData />}
    </>
  );
};

const PricingPage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default PricingPage;
