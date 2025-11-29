'use client';
import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import { useSearchParams } from 'next/navigation';
import { addParams } from '@/helpers/add-id-params';
import { ColumnDef } from '@tanstack/react-table';
import {
  PricingGroup,
  PricingGroupResponse,
} from '@/types/data-types/pricing-groups';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import PricingHeader from './header';

import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { getFacilitiesName } from '@/helpers/get-facilities-name';
import { hasPermissionForAllFacilities } from '@/helpers/has-permission-for-all-facilities';

interface PricingFacility {
  facility: { id: number };
}
interface IgetFacilitiesWithEditPermission {
  facilityPricing: PricingFacility[];
  hasMoreFacilities: boolean;
  inUse: boolean;
}

type PricingTableProps = {
  data?: PricingGroupResponse;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
};

const PricingTable = ({ data, toggleModal }: PricingTableProps) => {
  const searchParams = useSearchParams();
  const pricingData = data?.data || [];

  const permissionsList = data?.facilityList;

  const { updateFacility } = useFacilityStore();
  const { data: facilities } = useGetFacilities();

  const getFacilitiesWithPermission = (
    row: IgetFacilitiesWithEditPermission,
    action: string,
  ) => {
    const currentFacilities = row.facilityPricing.map(
      (item: { facility: { id: number } }) => String(item.facility.id),
    );
    const result = hasPermissionForAllFacilities({
      action: `Pricing ${action}`,
      permissionsList,
      currentFacilities,
      hasMoreFacilities: row.hasMoreFacilities,
      updateFacility,
      allActiveFacilities: facilities,
      toggleModal,
      currentPage: 'Pricing Group',
      inUse: row.inUse,
    });
    return result;
  };

  const handlePricingAction = ({
    row,
    action,
  }: {
    row: PricingGroup;
    action: 'delete' | 'edit';
  }) => {
    const result = getFacilitiesWithPermission(
      row as IgetFacilitiesWithEditPermission,
      action as string,
    );
    if (result === 'full access') {
      addParams(String(row.id) || '', searchParams);
      toggleModal(action, true);
    }
  };

  const selectItems: {
    [key: string]: { onClick: (row: PricingGroup) => void };
  } = {
    Delete: {
      onClick: (row) =>
        handlePricingAction({
          row,
          action: 'delete',
        }),
    },
    Edit: {
      onClick: (row) =>
        handlePricingAction({
          row,
          action: 'edit',
        }),
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'name',
      header: 'Pricing Group Name',
      meta: {
        type: 'truncate',
        className: 'w-40',
      },
      cell: (info) => info.getValue() as string,
    },
    {
      accessorKey: 'store',
      header: 'Store',
      meta: {
        type: 'truncate',
        className: 'w-40',
      },
      cell: (rowData) => {
        const row = rowData.row.original as PricingGroup;
        const storePricing = row.pricing.find(
          (price) => price.pricingPlatform.toLowerCase() === 'store',
        );

        return storePricing ? Number(storePricing.price).toFixed(2) : 'N/A';
      },
    },
    {
      accessorKey: 'web',
      header: 'Web',
      meta: {
        type: 'truncate',
        className: 'w-40',
      },
      cell: (rowData) => {
        const row = rowData.row.original as PricingGroup;
        const webPricing = row.pricing.find(
          (price) => price.pricingPlatform.toLowerCase() === 'web',
        );

        return webPricing ? Number(webPricing.price).toFixed(2) : 'N/A';
      },
    },
    {
      accessorKey: 'facility',
      header: 'Facility(ies)',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[430px]',
      },
      cell: (info) => {
        const { facilityPricing, hasMoreFacilities } = info.row
          .original as PricingGroup;
        return getFacilitiesName(facilityPricing, hasMoreFacilities);
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as PricingGroup;

        return (
          <div className="flex justify-end">
            <Dropdown
              btnClassName="flex justify-end w-full"
              onClick={(title) => selectItems[title].onClick(row)}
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

  const addPeriod = (newPeriod: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('period', newPeriod);
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, '', newUrl);
  };
  const pageSizeParam = searchParams.get('pageSize');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const pageParam = searchParams.get('page');
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  return (
    <Table
      columns={columns}
      data={pricingData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <PricingHeader
        total={total}
        permissionsList={permissionsList}
        addPeriod={addPeriod}
        toggleModal={toggleModal}
      />
    </Table>
  );
};

export default PricingTable;
