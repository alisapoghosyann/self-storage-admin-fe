'use client';
import { Suspense } from 'react';
import { useModalState } from '@/hooks/useModalState';
import NoData from '@/app/reusable/no-data';
import FacilitiesTable from './table';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import Spinner from '@/app/reusable/spinner';
import FacilityDrawner from './drawer';
import { FacilitiesResponseData } from '@/types/data-types/facilities';
import useGetAllParams from '@/hooks/useGetAllParams';
import { useFetchTableFacilities } from '@/api/facilities';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();
  const { page, pageSize, search } = useGetAllParams({ getFacilities: false });

  const { data, isFetching: isPending } = useFetchTableFacilities({
    page,
    pageSize,
    search,
    IsAllData: true,
  });
  const facilitiesData = data?.data || [];

  return (
    <>
      <FacilityDrawner modalState={modalState} toggleModal={toggleModal} />
      <FacilitiesTable
        toggleModal={toggleModal}
        data={isPending ? undefined : (data as FacilitiesResponseData)}
      />
      {isPending ? <Skeleton /> : facilitiesData.length ? null : <NoData />}
    </>
  );
};

const FacilitiesPage = () => (
  <Suspense fallback={<Spinner />}>
    <SuspenseComponent />
  </Suspense>
);

export default FacilitiesPage;
