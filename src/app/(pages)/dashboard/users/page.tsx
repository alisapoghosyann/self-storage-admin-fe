import UsersPage from '@/app/components/users';
import Spinner from '@/app/reusable/spinner';
import React, { Suspense } from 'react';

const Users = async () => {
  return (
    <div className="mb-[32px] h-full min-h-[calc(100vh-210px)] rounded-3xl bg-white p-6 shadow-gray">
      <Suspense fallback={<Spinner />}>
        <UsersPage />
      </Suspense>
    </div>
  );
};
export default Users;
