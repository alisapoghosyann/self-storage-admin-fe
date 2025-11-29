'use client';
import NoData from '@/app/reusable/no-data';
import { useModalState } from '@/hooks/useModalState';
import { Suspense } from 'react';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NewLeadsFromTenantsTable from './table';
import { useTenants } from '@/api/tenant';
import TenantsDrawners from '../tenants/drawners';

const NewLeadsfromTenantsContent = () => {
  const { modalState, toggleModal } = useModalState();

  const { data, isFetching: isPending } = useTenants({ type: 'lead' });
  const permissionsList = data?.facilityList;
  const packagesData = data?.data || [];

  return (
    <div className="flex flex-col gap-3">
      <TenantsDrawners
        toggleModal={toggleModal}
        modalState={modalState}
        permissionsList={permissionsList}
      />
      <NewLeadsFromTenantsTable
        toggleModal={toggleModal}
        data={isPending ? undefined : data}
      />
      {isPending ? <Skeleton /> : packagesData.length ? null : <NoData />}
    </div>
  );
};

const NewLeadsFromTenantsPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <NewLeadsfromTenantsContent />
    </Suspense>
  );
};

export default NewLeadsFromTenantsPage;
