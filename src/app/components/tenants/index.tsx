'use client';
import TenantsTable from './table';
import NoData from '@/app/reusable/no-data';
import { useModalState } from '@/hooks/useModalState';
import { Suspense } from 'react';
import Spinner from '@/app/reusable/spinner';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import TenantsDrawners from './drawners';
import { useTenants } from '@/api/tenant';
import { useSearchParams } from 'next/navigation';
import type { TenantType } from '@/types/data-types/tenant';

const TenantsContent = () => {
  const { modalState, toggleModal } = useModalState();
  const searchParams = useSearchParams();
  const activeTenant = (searchParams.get('type') as TenantType) ?? 'tenant';

  const { data, isFetching: isPending } = useTenants({ type: activeTenant });
  const permissionsList = data?.facilityList;
  const packagesData = data?.data || [];

  return (
    <div className="flex flex-col gap-3">
      <TenantsDrawners
        toggleModal={toggleModal}
        modalState={modalState}
        permissionsList={permissionsList}
      />
      <TenantsTable
        toggleModal={toggleModal}
        data={isPending ? undefined : data}
      />
      {isPending ? <Skeleton /> : packagesData.length ? null : <NoData />}
    </div>
  );
};

const TenantsPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <TenantsContent />
    </Suspense>
  );
};

export default TenantsPage;
