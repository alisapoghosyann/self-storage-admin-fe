'use client';
import Table from '@/app/reusable/table/data-table';
import { useRouter, useSearchParams } from 'next/navigation';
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
import { formatDate } from '@/app/elements/date/format-date';
import { ReservationTableData } from '@/types/data-types/reservations';
import TabSwitcher from '@/app/reusable/toggle';
import type { TenantData, TenantDataResponse } from '@/types/data-types/tenant';
import { useState } from 'react';
import SingleTenantView from '@/app/reusable/single-tenant-view';
import { closeDrawner } from '@/helpers/empty-query';

const swichType = {
  new_lead: {
    label: 'Current Tenants',
    type: 'new_lead',
  },
  tenant: {
    label: 'Old Tenants',
    type: 'tenant',
  },
};

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

type TenantsTableProps = {
  data?: TenantDataResponse;
  toggleModal: (key: ModalKey, value: boolean) => void;
};

const TenantsTable = ({ data, toggleModal }: TenantsTableProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const [selectedTenant, setSelectedTenant] = useState<boolean>(false);

  const leadsData = data?.data || [];
  const permissionsList = data?.facilityList;
  const { data: facilities } = useGetFacilities();
  const { updateFacility } = useFacilityStore();
  const facilityList = facilities?.map((facility) => facility.name);

  const periodType =
    (searchParams.get('type') as keyof typeof swichType) || 'new_lead';
  const period = swichType[periodType];

  const handleSwitchPeriod = (newLabel: string) => {
    const newKey = Object.keys(swichType).find(
      (key) => swichType[key as keyof typeof swichType].label === newLabel,
    );

    if (!newKey) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set('type', swichType[newKey as keyof typeof swichType].type);
    router.push(`${window.location.pathname}?${params.toString()}`);
  };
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
        return Array.isArray(phoneNumbers) && phoneNumbers.length
          ? phoneNumbers
              .map((phone) => `+${phone.phoneCountryCode}-${phone.phoneNumber}`)
              .join(', ')
          : 'N/A';
      },
      meta: {
        type: 'truncate',
        className: 'w-[150px]',
      },
    },
    {
      accessorKey: 'unitDetails',
      header: 'Unit Details',
      cell: ({ row }) => {
        const data = row.original as ReservationTableData;
        const storageUnit = data.rentals[0]?.storageUnit;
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
        const data = row.original as ReservationTableData;
        const scheduledMoveInDate = data.rentals[0]?.scheduledMoveInDate;

        return (
          <Text
            className="text-gray-500"
            style={TextStyle.BodyBaseLargeMedium}
            value={
              !!scheduledMoveInDate ? formatDate(scheduledMoveInDate) : 'N/A'
            }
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
      <TableHeaderInfo showFilter total={total} totalTitle="Tenant">
        <div className="mr-4">
          <TabSwitcher
            tabs={[swichType['new_lead'].label, swichType['tenant'].label]}
            period={period.label ?? swichType['new_lead'].label}
            onClick={handleSwitchPeriod}
          />
        </div>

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

export default TenantsTable;
