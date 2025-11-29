'use client';
import { Suspense } from 'react';
import { useModalState } from '@/hooks/useModalState';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import PackagesDrawners from './drawners';
import PackagesTable from './table';
import { usePackages } from '@/api/packages';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();
  const { data, isFetching: isPending } = usePackages();
  const packagesData = data?.data || [];

  return (
    <>
      <PackagesDrawners modalState={modalState} toggleModal={toggleModal} />
      <PackagesTable
        data={isPending ? undefined : data}
        toggleModal={toggleModal}
      />
      {isPending ? <Skeleton /> : packagesData.length ? null : <NoData />}
    </>
  );
};

const PackagesPage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default PackagesPage;
