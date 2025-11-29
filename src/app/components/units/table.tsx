import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import { Unit } from '@/types/data-types/units';
import { useSearchParams } from 'next/navigation';
import { addParams } from '@/helpers/add-id-params';
import PrimaryFilterIcon from '@/assets/icons/filter.svg';
import GrayFilterIcon from '@/assets/icons/filter-gray.svg';
import { CellContext, ColumnDef } from '@tanstack/react-table';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import Toggle from '@/app/reusable/switch/toggle';
import dynamic from 'next/dynamic';

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);
import TableHeaderInfo from '@/app/reusable/table-header-info';

import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import getInUseFiltersCount from '@/helpers/get-in-use-filters-count';
import Tag from '@/app/elements/tags/tag';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { useUnits } from '@/api/units';
import { memo } from 'react';
import { hasPermissionForAllFacilities } from '@/helpers/has-permission-for-all-facilities';

interface IgetFacilitiesWithEditPermission {
  facility: { id: string };
  inUse?: boolean;
}

type UnitsTableProps = {
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
};

const UnitsTable = ({ toggleModal }: UnitsTableProps) => {
  const { data } = useUnits();
  const unitData = data?.data || [];

  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const filterList = data?.filterList || [];
  const permissionsList = data?.facilityList;

  const { updateFacility } = useFacilityStore();
  const { data: facilities } = useGetFacilities();

  const inUseFiltersCount = getInUseFiltersCount();

  const getFacilitiesWithPermission = (
    row: IgetFacilitiesWithEditPermission,
    action: string,
  ) => {
    const currentFacilities = [row.facility.id];
    const result = hasPermissionForAllFacilities({
      action: `Unit ${action}`,
      permissionsList,
      currentFacilities,
      updateFacility,
      allActiveFacilities: facilities,
      toggleModal,
      currentPage: 'Unit',
      inUse: row.inUse,
    });
    return result;
  };

  const handleUnitsAction = ({
    row,
    action,
  }: {
    row: Unit;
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
    [key: string]: { onClick: (row: Unit) => void };
  } = {
    Delete: {
      onClick: (row) => {
        handleUnitsAction({
          row,
          action: 'delete',
        });
      },
    },
    Edit: {
      onClick: (row) => {
        handleUnitsAction({
          row,
          action: 'edit',
        });
      },
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];
  const filterElements = [
    {
      accessorKey: 'facility',
      header: 'Facility',
      cell: (rowData: CellContext<unknown, unknown>) => {
        const unit = rowData.row.original as Unit;

        const facilityName = unit?.facility.name;

        return (
          <span className="w-full font-medium text-gray-500">
            {facilityName}
          </span>
        );
      },
    },
  ];
  if (filterList.length) {
    filterElements.push(
      ...filterList.map((filter) => ({
        accessorKey: filter.name,
        header: filter.name,
        meta: {
          type: 'truncate',
          className: 'w-full max-w-60',
        },
        cell: (rowData: CellContext<unknown, unknown>) => {
          const unit = rowData.row.original as Unit;
          const selectedOptions =
            unit?.filters
              ?.find((item) => item.filter?.id == filter.id)
              ?.selectedOptions.map((item) => item?.name)
              ?.join(', ') || 'N/A';

          return <span>{selectedOptions}</span>;
        },
      })),
    );
  }

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'name',
      header: 'Unit Name',
      meta: {
        type: 'truncate',
        className: 'w-24',
      },
      cell: (rowData) => {
        const unit = rowData.row.original as Unit;
        return unit.name;
      },
    },
    ...filterElements,
    {
      accessorKey: 'pricingGroup',
      header: 'Pricing Group',
      meta: {
        type: 'truncate',
        className: 'w-32',
      },
      cell: (rowData) => {
        const unit = rowData.row.original as Unit;
        return unit.pricingGroup?.name;
      },
    },
    {
      accessorKey: 'dimensions',
      header: 'Dimensions',
      meta: {
        type: 'truncate',
        className: 'w-[105px]',
      },
      cell: (rowData) => {
        const unit = rowData.row.original as Unit;
        const { x, y, z } = unit?.unitDimensions || {
          x: '',
          y: '',
          z: '',
        };

        return `${x}x${y}x${z}`;
      },
    },
    {
      accessorKey: 'rentable',
      header: 'Rentable',
      cell: (rowData) => {
        const unit = rowData.row.original as Unit;
        return <Toggle enabled={unit?.rentable} onChange={() => {}} />;
      },
    },
    {
      accessorKey: 'doorWidth',
      header: 'Door Width (ft)',
      meta: {
        type: 'truncate',
        className: 'max-w-20',
      },
      cell: (rowData) => Number(rowData.getValue()).toFixed(2),
    },
    {
      accessorKey: 'doorHeight',
      header: 'Door Height',
      meta: {
        type: 'truncate',
        className: 'max-w-20',
      },
      cell: (rowData) => Number(rowData.getValue()).toFixed(2),
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as Unit;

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

  return (
    <Table
      columns={columns}
      data={unitData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo showFilter={true} total={total} totalTitle="Unit">
        {!!inUseFiltersCount ? (
          <Tag
            onClick={() => toggleModal('filter', true)}
            className="mr-4 flex items-center justify-between gap-2 px-3 py-2"
          >
            <PrimaryFilterIcon />
            <Text
              style={TextStyle.BodySmBold}
              value={`Filter${inUseFiltersCount}`}
            />
          </Tag>
        ) : (
          <div
            className="mr-4 flex cursor-pointer items-center justify-between gap-2 px-3 py-2"
            onClick={() => toggleModal('filter', true)}
          >
            <GrayFilterIcon />
            <Text
              className="text-gray-500"
              style={TextStyle.BodySmMedium}
              value="Filter"
            />
          </div>
        )}
        <PermissionButton
          action="Unit Create"
          modalKey="create"
          toggleModal={toggleModal}
          permissionsList={permissionsList}
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default memo(UnitsTable);
