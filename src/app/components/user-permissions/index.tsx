'use client';
import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Text, TextStyle } from '@/app/elements/typography/text';
import StandalonePagination from '@/app/reusable/pagination/standalone-pagination';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import NoData from '@/app/reusable/no-data';
import UserPermissionsHeader from './user-permissions-header';
import UserPermissionsList from './user-permissions-list';
import CustomCheckbox from '@/app/reusable/checkbox/checkbox';
import SubHeader from './sub-header';
import Button from '@/app/elements/button/button';
import { useUserPermissions } from '@/api/user-permissions';
import { useCreateUserPermissions } from '@/api/user-permissions/create';
import { toast } from 'react-toastify';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { PAGE_SIZE_OPTIONS } from '@/constants/data/options';

const PermissionsContent = () => {
  const [selectAll, setSelectAll] = useState(false);
  const [selectedPermissions, setSelectedPermissions] = useState<{
    [key: number]: boolean;
  }>({});
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get('search') || '';
  const pageParam = searchParams.get('page');
  const id = searchParams.get('id');
  const facility = searchParams.get('tab') || '';

  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const pageSizeParam = searchParams.get('pageSize');
  const parsedPageSize = pageSizeParam
    ? parseInt(pageSizeParam, 10)
    : PAGE_SIZE_OPTIONS[0];
  const pageSize = PAGE_SIZE_OPTIONS.includes(parsedPageSize)
    ? parsedPageSize
    : PAGE_SIZE_OPTIONS[0];
  const { data: permissionsResponse, isPending } = useUserPermissions({
    id: id || '',
    page: currentPage,
    pageSize: pageSize,
    search: searchTerm,
    facility: facility.trim(),
  });

  const queryClient = useQueryClient();
  const { mutateAsync: createPermissions, isPending: createLoading } =
    useCreateUserPermissions();

  const permissions =
    permissionsResponse?.data?.flatMap((elem) => elem.permissionsList) || [];
  const totalPages = permissionsResponse?.totalPages || 1;
  const user = permissionsResponse?.user;
  const total = permissionsResponse?.total || 0;

  const hasData = permissions && permissions.length > 0;

  const handleGlobalSelectAllChange = () => {
    const newSelectedPermissions = permissions.reduce(
      (acc, category) => {
        category.permissions.forEach((perm) => {
          acc[perm.id] = !selectAll;
        });
        return acc;
      },
      {} as { [key: number]: boolean },
    );
    setSelectedPermissions(newSelectedPermissions);
    setSelectAll(!selectAll);
  };

  const handlePermissionChange = (permissionId: number) => {
    setSelectedPermissions((prev) => ({
      ...prev,
      [permissionId]: !prev[permissionId],
    }));
  };

  const handleCategoryChange = (categoryId: number, isSelected: boolean) => {
    setSelectedPermissions((prev) => {
      const updatedPermissions = { ...prev };
      const category = permissions.find(
        (cat) => cat.category_id === categoryId,
      );
      if (category) {
        category.permissions.forEach((perm) => {
          updatedPermissions[perm.id] = isSelected;
        });
      }
      return updatedPermissions;
    });
  };

  const selectedCount =
    Object.values(selectedPermissions).filter(Boolean).length;
  const totalPermissions = permissions.reduce(
    (acc, category) => acc + category.permissions?.length,
    0,
  );

  const handleSave = async () => {
    const selectedPermissionIds = Object.keys(selectedPermissions).filter(
      (key) => selectedPermissions[parseInt(key, 10)],
    );

    if (selectedPermissionIds.length === 0) {
      return;
    }

    const data = permissionsResponse?.facilityList || [];
    const matchingFacility = data?.find((f) => f.facilityName === facility);

    const companyId = matchingFacility?.globalCompanyId || 1;

    const payload = {
      userId: id || '',
      companyId,
      facilityName: facility || data[0]?.facilityName,
      permissions: selectedPermissionIds.map(Number),
    };

    try {
      const result = await createPermissions(payload);
      queryClient.invalidateQueries(['permissions'] as InvalidateQueryFilters);
      setSelectedPermissions({});
      toast.success(result.message);
    } catch (err) {
      const error = err as Error;
      toast.error(error.message || 'Permission update failed');
    }
  };

  return (
    <div className="mb-[250px] flex flex-col gap-3">
      <SubHeader user={user} />
      <UserPermissionsHeader isPending={isPending} />
      <div
        className="flex items-center justify-between border-b border-gray-100 px-6 pb-5 pt-2"
        id="permissions-header"
      >
        <div className="flex items-center gap-5">
          {!!totalPermissions && (
            <CustomCheckbox
              id="select-all"
              enabled={selectAll}
              isSelectedNotAll={
                selectedCount > 0 && selectedCount < totalPermissions
              }
              onChange={handleGlobalSelectAllChange}
            />
          )}
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            value="Name"
            className="text-gray-400"
          />
        </div>
      </div>
      {isPending ? (
        <div className="mt-3">
          <Skeleton />
        </div>
      ) : hasData ? (
        <>
          <UserPermissionsList
            permissions={permissions}
            selectedPermissions={selectedPermissions}
            handlePermissionChange={handlePermissionChange}
            handleCategoryChange={handleCategoryChange}
          />
          {totalPages > 1 && (
            <StandalonePagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              total={total}
            />
          )}
        </>
      ) : (
        <NoData />
      )}
      <div className="fixed bottom-0 left-[250px] flex w-[calc(100%-250px)] items-center justify-between bg-white px-14 py-4">
        <Text
          style={TextStyle.BodySmRegular}
          className="text-gray-500"
          value="Your changes will be saved after you click on the save button."
        />
        <Button onClick={handleSave} disabled={createLoading || !selectedCount}>
          Save
        </Button>
      </div>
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
