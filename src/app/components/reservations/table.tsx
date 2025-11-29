'use client';
import Table from '@/app/reusable/table/data-table';
import { useSearchParams } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { ModalKey } from '@/types/data-types/users';
import dynamic from 'next/dynamic';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import {
  ReservationDataResponse,
  ReservationTableData,
} from '@/types/data-types/reservations';
import { PhoneNumber } from '@/types/data-types/phone-number';
import ActionIcon from '@/assets/icons/dots.svg';
import { addParams } from '@/helpers/add-id-params';
import Dropdown from '@/app/reusable/popover/dropdown';
import { formatDate } from '@/app/elements/date/format-date';

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

type ReservationTableProps = {
  data?: ReservationDataResponse;
  toggleModal: (key: ModalKey, value: boolean) => void;
};

const ReservationTable = ({ data, toggleModal }: ReservationTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const reservationData = data?.data || [];
  const permissionsList = data?.facilityList;

  const items = [{ title: 'Edit' }, { title: 'Delete' }];
  const handlRentalAction = ({
    row,
    action,
  }: {
    row: ReservationTableData;
    action: 'delete' | 'edit';
  }) => {
    toggleModal(action, true);
    addParams(String(row.id), searchParams);
  };

  const selectItems: {
    [key: string]: { onClick: (row: ReservationTableData) => void };
  } = {
    Delete: {
      onClick: (row) =>
        handlRentalAction({
          row,
          action: 'delete',
        }),
    },
    Edit: {
      onClick: (row) =>
        handlRentalAction({
          row,
          action: 'edit',
        }),
    },
  };

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'reservationId',
      header: 'Reservation ID',
      cell: ({ row }) => {
        const { tenant } = row.original as ReservationTableData;
        return (
          <div className="w-full">
            <Text
              value={`${tenant.firstName} ${tenant.lastName}`}
              style={TextStyle.BodyBaseLargeSemibold}
              className="font-medium text-gray-900"
            />
            <Text
              value={tenant.email}
              style={TextStyle.BodySmallMedium}
              className="font-medium text-gray-500"
            />
          </div>
        );
      },
    },
    {
      accessorKey: 'tenant',
      header: 'Tenant',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: ({ row }) => {
        const { tenant } = row.original as ReservationTableData;
        const phoneNumbers = tenant.phoneNumbers as PhoneNumber[];
        return phoneNumbers
          .map((phone: PhoneNumber) => phone.phoneNumber)
          .join(', ');
      },
    },
    {
      accessorKey: 'unitDetails',
      header: 'Unit Details',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: ({ row }) => {
        const { storageUnit } = row.original as ReservationTableData;
        return !!storageUnit ? storageUnit.name : 'N/A';
      },
    },
    {
      accessorKey: 'desiredMoveIn',
      header: 'Desired Move in',
      meta: {
        type: 'truncate',
        className: 'w-32',
      },
      cell: ({ row }) => {
        const { scheduledMoveInDate } = row.original as ReservationTableData;
        return !!scheduledMoveInDate ? formatDate(scheduledMoveInDate) : 'N/A';
      },
    },
    {
      accessorKey: 'nextFollowUp',
      header: 'Next Follow Up',
      meta: {
        type: 'truncate',
        className: 'w-32',
      },
      cell: ({ row }) => {
        const { scheduledMoveOutDate } = row.original as ReservationTableData;
        return !!scheduledMoveOutDate
          ? formatDate(scheduledMoveOutDate)
          : 'N/A';
      },
    },
    {
      accessorKey: 'lastUpdated',
      header: 'Last Updated',
      meta: {
        type: 'truncate',
        className: 'w-32',
      },
      cell: ({ row }) => {
        const { updated_at } = row.original as ReservationTableData;
        return !!updated_at ? formatDate(updated_at) : 'N/A';
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: ({ row }) => {
        const rowData = row.original as ReservationTableData;
        return (
          <div className="flex justify-end">
            <Dropdown
              btnClassName="flex justify-end w-full"
              onClick={(title) => selectItems[title].onClick(rowData)}
              items={items}
              poper={
                <div className="justify-self-end rounded-xl p-3 hover:bg-primary-50">
                  <ActionIcon />
                </div>
              }
            />
          </div>
        );
      },
    },
  ];

  return (
    <Table
      columns={columns}
      data={reservationData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="Reservation">
        <PermissionButton
          action="Rental Create"
          modalKey="create"
          toggleModal={toggleModal}
          permissionsList={permissionsList}
          title="Create"
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default ReservationTable;
