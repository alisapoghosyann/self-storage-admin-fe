'use client';
import React, { Suspense } from 'react';
import { Text, TextStyle } from '@/app/elements/typography/text';
import PermissionsHeader from './permissions-header';
import StandalonePagination from '@/app/reusable/pagination/standalone-pagination';
import PermissionsList from './permissions-list';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import { usePermissions } from '@/api/permissions';

const PermissionsContent = () => {
  const { data: permissionsResponse, isPending } = usePermissions();
  const permissions = permissionsResponse?.data;
  const totalPages = permissionsResponse?.totalPages || 1;
  const total = permissionsResponse?.total || 0;

  const hasData = permissions && Object.keys(permissions).length > 0;

  return (
    <div className="flex flex-col gap-3">
      <PermissionsHeader />
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
        <Text
          style={TextStyle.BodyBaseLargeSemibold}
          value="Name"
          className="text-gray-900"
        />
      </div>
      {isPending ? (
        <div className="mt-3">
          <Skeleton />
        </div>
      ) : hasData ? (
        <>
          <PermissionsList permissions={permissions} />
          {totalPages > 1 && (
            <StandalonePagination
              total={total}
              currentPage={1}
              totalPages={totalPages}
              pageSize={10}
            />
          )}
        </>
      ) : (
        <NoData />
      )}
    </div>
  );
};

const PermissionsPage = () => {
  return (
    <Suspense fallback={<Skeleton />}>
      <PermissionsContent />
    </Suspense>
  );
};

export default PermissionsPage;
