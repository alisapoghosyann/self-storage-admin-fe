'use client';
import { Suspense } from 'react';
import { useModalState } from '@/hooks/useModalState';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import WebsiteTable from './table';
import WebsiteDrawners from './drawners';
import { useWebsites } from '@/api/website';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();

  const { data, isFetching: isPending } = useWebsites();

  const websitesData = data?.data || [];

  return (
    <>
      <WebsiteDrawners modalState={modalState} toggleModal={toggleModal} />
      <WebsiteTable
        totalPages={data?.totalPages || 0}
        data={isPending ? undefined : data}
        toggleModal={toggleModal}
      />
      {isPending ? <Skeleton /> : websitesData.length ? null : <NoData />}
    </>
  );
};

const WebsitePage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default WebsitePage;
