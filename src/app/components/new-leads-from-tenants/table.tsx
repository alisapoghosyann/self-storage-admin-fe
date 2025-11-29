'use client';
import Table from '@/app/reusable/table/data-table';
import { useSearchParams } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { ModalKey } from '@/types/data-types/users';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { useFacilityStore } from '@/store/zustand/facility';
import dynamic from 'next/dynamic';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import { getFacilitiesWithPermission } from '@/helpers/get-permission';
import ActionIcon from '@/assets/icons/dots.svg';
import { addParams } from '@/helpers/add-id-params';
import Dropdown from '@/app/reusable/popover/dropdown';
import { ReservationTableData } from '@/types/data-types/reservations';
import type { TenantData, TenantDataResponse } from '@/types/data-types/tenant';
import SingleTenantView from '@/app/reusable/single-tenant-view';
import { closeDrawner } from '@/helpers/empty-query';
import { useState } from 'react';

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

type NewLeadsFromTenantsTableProps = {
  data?: TenantDataResponse;
  toggleModal: (key: ModalKey, value: boolean) => void;
};

const NewLeadsFromTenantsTable = ({
  data,
  toggleModal,
}: NewLeadsFromTenantsTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const leadsData = data?.data || [];
  const permissionsList = data?.facilityList;
  const { data: facilities } = useGetFacilities();
  const { updateFacility } = useFacilityStore();
  const facilityList = facilities?.map((facility) => facility.name);
  const [selectedTenant, setSelectedTenant] = useState<boolean>(false);

  const getFacilitiesWithEditPermission = () =>
    getFacilitiesWithPermission({
      action: 'Leads Edit',
      facilityList: facilityList || [],
      permissionsList,
      facilities,
      updateFacility,
    });

  const items = [{ title: 'Edit' }];
  const selectItems: {
    [key: string]: { onClick: (id: number) => void };
  } = {
    Delete: {
      onClick: (id) => {
        toggleModal('delete', true);
        addParams(String(id), searchParams);
      },
    },
    Edit: {
      onClick: (id) => {
        toggleModal('edit', true);
        getFacilitiesWithEditPermission();
        addParams(String(id), searchParams);
      },
    },
  };

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'nameSurname',
      header: 'Name Surname',
      cell: ({ row }) => {
        const { firstName, lastName, email } = row.original as TenantData;
        return (
          <div>
            <Text
              value={`${firstName} ${lastName}`}
              style={TextStyle.BodyBaseLargeSemibold}
              className="text-gray-900"
            />
            <Text
              value={email}
              style={TextStyle.BodySmallMedium}
              className="text-gray-500"
            />
          </div>
        );
      },
    },
    {
      accessorKey: 'phoneNumber',
      header: 'Phone Number',
      cell: ({ row }) => {
        const { phoneNumbers } = row.original as TenantData;
        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
            value={
              Array.isArray(phoneNumbers) && phoneNumbers.length
                ? phoneNumbers.map((phone) => phone.phoneNumber).join(', ')
                : 'N/A'
            }
          />
        );
      },
    },
    {
      accessorKey: 'unitDetails',
      header: 'Unit Details',
      cell: ({ row }) => {
        const { storageUnit } = row.original as ReservationTableData;
        return (
          <Text
            className="text-gray-500"
            style={TextStyle.BodyBaseLargeMedium}
            value={!!storageUnit ? storageUnit.name : 'N/A'}
          />
        );
      },
    },
    {
      accessorKey: 'desiredMoveIn',
      header: 'Desired Move in',
      cell: ({ row }) => {
        const { scheduledMoveInDate } = row.original as ReservationTableData;
        const date = scheduledMoveInDate
          ? new Date(scheduledMoveInDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : 'N/A';

        return (
          <Text
            className="text-gray-500"
            style={TextStyle.BodyBaseLargeMedium}
            value={date}
          />
        );
      },
    },
    {
      accessorKey: 'nextFollowUp',
      header: 'Next Follow Up',
      cell: ({ row }) => {
        const { scheduledMoveOutDate } = row.original as ReservationTableData;
        const date = scheduledMoveOutDate
          ? new Date(scheduledMoveOutDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : 'N/A';

        return (
          <Text
            className="text-gray-500"
            style={TextStyle.BodyBaseLargeMedium}
            value={date}
          />
        );
      },
    },
    {
      accessorKey: 'lastUpdated',
      header: 'Last Updated',
      cell: ({ row }) => {
        const { updated_at } = row.original as ReservationTableData;
        const date = updated_at
          ? new Date(updated_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : 'N/A';

        return (
          <Text
            className="text-gray-500"
            style={TextStyle.BodyBaseLargeMedium}
            value={date}
          />
        );
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: ({ row }) => {
        const { id } = row.original as ReservationTableData;
        return (
          <div className="flex justify-end">
            <Dropdown
              btnClassName="flex justify-end w-full"
              onClick={(title) => selectItems[title].onClick(id)}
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

  const onClose = () => {
    setSelectedTenant(false);
    closeDrawner({ searchParams, param: ['facilityId', 'id'] });
  };

  return (
    <Table
      columns={columns}
      data={leadsData}
      onClick={(row: unknown) => {
        const { id } = row as ReservationTableData;
        addParams(String(id), searchParams);
        setSelectedTenant(true);
        getFacilitiesWithEditPermission();
      }}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <SingleTenantView
        isOpen={selectedTenant}
        onClose={onClose}
        setIsOpen={setSelectedTenant}
      />
      <TableHeaderInfo total={total} totalTitle="Dimensions">
        <PermissionButton
          action="Leads Create"
          modalKey="create"
          toggleModal={toggleModal}
          permissionsList={permissionsList}
          title="Create"
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default NewLeadsFromTenantsTable;
