'use client';
import NoData from '@/app/reusable/no-data';
import { useModalState } from '@/hooks/useModalState';
import { Suspense } from 'react';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NewLeadsTable from './table';
import { useTenants } from '@/api/tenant';
import TenantsDrawners from '../tenants/drawners';

const NewLeadsContent = () => {
  const { modalState, toggleModal } = useModalState();

  const { data, isFetching: isPending } = useTenants({ type: 'new_lead' });
  const permissionsList = data?.facilityList;
  const packagesData = data?.data || [];

  return (
    <div className="flex flex-col gap-3">
      <TenantsDrawners
        toggleModal={toggleModal}
        modalState={modalState}
        permissionsList={permissionsList}
      />
      <NewLeadsTable
        toggleModal={toggleModal}
        data={isPending ? undefined : data}
      />
      {isPending ? <Skeleton /> : packagesData.length ? null : <NoData />}
    </div>
  );
};

const NewLeadsPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <NewLeadsContent />
    </Suspense>
  );
};

export default NewLeadsPage;
