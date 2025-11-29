'use client';
import { Suspense } from 'react';
import { useUsers } from '@/api/users';
import { useModalState } from '@/hooks/useModalState';
import NoData from '@/app/reusable/no-data';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import Spinner from '@/app/reusable/spinner';
import UserDrawner from './drawners';
import UsersTable from './table';

const SuspenseComponent = () => {
  const { modalState, toggleModal } = useModalState();

  const { data, isFetching: isPending } = useUsers();
  const permissionsList = data?.facilityList;

  const usersData = data?.data || [];

  return (
    <>
      <UserDrawner
        modalState={modalState}
        toggleModal={toggleModal}
        permissionsList={permissionsList}
      />
      <UsersTable
        toggleModal={toggleModal}
        data={isPending ? undefined : data}
      />
      {isPending ? <Skeleton /> : usersData.length ? null : <NoData />}
    </>
  );
};

const UsersPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <SuspenseComponent />
    </Suspense>
  );
};

export default UsersPage;
