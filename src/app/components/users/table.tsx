'use client';
import Table from '@/app/reusable/table/data-table';
import { useSearchParams } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import { addParams } from '@/helpers/add-id-params';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { User } from '@/types/data-types/users';
import { StatusVariant } from '@/types/data-types/users';
import Status from '@/app/elements/status';
import UserActions from './user-actions';
import Image from 'next/image';
import avatar from '@/assets/images/avatar.png';
import { UsersResponse } from '@/api/users';
import { useFacilityStore } from '@/store/zustand/facility';
import dynamic from 'next/dynamic';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import { getFacilitiesName } from '@/helpers/get-facilities-name';
import { hasPermissionForAllFacilities } from '@/helpers/has-permission-for-all-facilities';
import { useGetFacilities } from '@/api/indexed-db/facilities';

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);
type UsersTableProps = {
  data?: UsersResponse;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
};

const UsersTable = ({ data, toggleModal }: UsersTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const usersData = data?.data || [];
  const permissionsList = data?.facilityList;

  const { data: facilities } = useGetFacilities();
  const { updateFacility } = useFacilityStore();

  const getFacilitiesWithPermission = (row: User, action: string) => {
    const currentFacilities = row.facilityList.map(({ id }) => String(id));
    const result = hasPermissionForAllFacilities({
      action: `User ${action}`,
      permissionsList,
      currentFacilities,
      hasMoreFacilities: row.hasMoreFacilities,
      updateFacility,
      allActiveFacilities: facilities,
      toggleModal,
      currentPage: 'User',
      inUse: row.inUse,
    });
    return result;
  };

  const handleUserAction = ({
    row,
    action,
  }: {
    row: User;
    action: 'delete' | 'edit';
  }) => {
    const result = getFacilitiesWithPermission(row as User, action as string);
    if (result === 'full access') {
      addParams(row.id || '', searchParams);
      toggleModal(action, true);
    }
  };

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'Name',
      header: 'Name',
      cell: ({ row }) => {
        const { firstName, lastName, profilePicture, email } =
          row.original as User;
        return (
          <div className="flex w-full items-center gap-3">
            <Image
              src={profilePicture || avatar}
              alt={firstName}
              className="size-10 max-h-10 max-w-10 rounded-full"
            />
            <div>
              <span>{`${firstName} ${lastName}`}</span>
              <Text
                value={email}
                style={TextStyle.BodySmallMedium}
                className="font-medium text-gray-500"
              />
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: 'facilityList',
      header: 'Facility(ies)',
      meta: {
        type: 'truncate',
        className: 'w-40',
      },
      cell: ({ row }) => {
        const { facilityList, hasMoreFacilities } = row.original as User;
        return getFacilitiesName(
          facilityList.map((f) => ({ facility: { name: f.name } })),
          hasMoreFacilities,
        );
      },
    },
    {
      accessorKey: 'jobTitle',
      header: 'Job Title',
      meta: {
        type: 'truncate',
        className: 'w-40',
      },
      cell: ({ getValue }) => getValue<string>(),
    },
    {
      accessorKey: 'phoneNumbers',
      header: 'Phone Number',
      meta: {
        type: 'truncate',
        className: 'w-44',
      },
      cell: ({ row }) => {
        const { phoneNumbers } = row.original as User;
        return phoneNumbers.length
          ? phoneNumbers
              .map(
                ({ phoneCountryCode, phoneNumber }) =>
                  `+${phoneCountryCode}-${phoneNumber}`,
              )
              .join(', ')
          : 'N/A';
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ getValue }) => (
        <Status variant={getValue<string>()?.toLowerCase() as StatusVariant} />
      ),
    },
    {
      accessorKey: 'action',
      header: '',
      cell: ({ row }) => {
        const user = row.original as User;

        return (
          <UserActions
            id={user.id}
            onEdit={() => handleUserAction({ row: user, action: 'edit' })}
            onDelete={() => handleUserAction({ row: user, action: 'delete' })}
            status={user?.status?.toLowerCase() as 'active' | 'deactivated'}
            toggleModal={toggleModal}
            addParams={(id) => addParams(id, searchParams)}
          />
        );
      },
    },
  ];

  return (
    <Table
      columns={columns}
      data={usersData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="User">
        <PermissionButton
          action="User Create"
          modalKey="create"
          toggleModal={toggleModal}
          permissionsList={permissionsList}
          title="Invite"
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default UsersTable;
