import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import { UnitSize, UnitSizesResponse } from '@/types/data-types/unit-sizes';
import { useSearchParams } from 'next/navigation';
import { addParams } from '@/helpers/add-id-params';
import { ColumnDef } from '@tanstack/react-table';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import dynamic from 'next/dynamic';
import TableHeaderInfo from '@/app/reusable/table-header-info';

import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { getFacilitiesName } from '@/helpers/get-facilities-name';
import { hasPermissionForAllFacilities } from '@/helpers/has-permission-for-all-facilities';

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

interface UnitSizesFacility {
  facility: { id: number };
}
interface IgetFacilitiesWithEditPermission {
  facilityUnitSize: UnitSizesFacility[];
  hasMoreFacilities: boolean;
  inUse?: boolean;
}

type UnitSizesTableProps = {
  data?: UnitSizesResponse;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
};

const UnitSizesTable = ({ data, toggleModal }: UnitSizesTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const unitSizeData = data?.data || [];
  const permissionsList = data?.facilityList;
  const { updateFacility } = useFacilityStore();
  const { data: facilities } = useGetFacilities();

  const getFacilitiesWithPermission = (
    row: IgetFacilitiesWithEditPermission,
    action: string,
  ) => {
    const currentFacilities = row.facilityUnitSize.map(
      (item: { facility: { id: number } }) => String(item.facility.id),
    );
    const result = hasPermissionForAllFacilities({
      action: `Unit Size ${action}`,
      permissionsList,
      currentFacilities,
      hasMoreFacilities: row.hasMoreFacilities,
      updateFacility,
      allActiveFacilities: facilities,
      toggleModal,
      currentPage: 'Unit Size',
      inUse: row.inUse,
    });
    return result;
  };

  const handleUnitSizeAction = ({
    row,
    action,
  }: {
    row: UnitSize;
    action: 'delete' | 'edit';
  }) => {
    const result = getFacilitiesWithPermission(
      row as IgetFacilitiesWithEditPermission,
      action as string,
    );
    if (result === 'full access') {
      addParams(row.id || '', searchParams);
      toggleModal(action, true);
    }
  };

  const selectItems: {
    [key: string]: { onClick: (row: UnitSize) => void };
  } = {
    Delete: {
      onClick: (row) =>
        handleUnitSizeAction({
          row,
          action: 'delete',
        }),
    },
    Edit: {
      onClick: (row) =>
        handleUnitSizeAction({
          row,
          action: 'edit',
        }),
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'name',
      header: 'Unit Size',
      meta: {
        type: 'truncate',
        className: 'w-36',
      },
      cell: (rowData) => {
        const unit = rowData.row.original as UnitSize;
        return unit.name;
      },
      size: 200,
    },
    {
      accessorKey: 'min_size_sqft',
      header: 'Minimum (sqft)',
      meta: {
        type: 'truncate',
        className: 'w-32',
      },
      cell: (info) => Number(info.getValue()).toFixed(2),
    },
    {
      accessorKey: 'max_size_sqft',
      header: 'Maximum (sqft)',
      meta: {
        type: 'truncate',
        className: 'w-32',
      },
      cell: (info) => Number(info.getValue()).toFixed(2),
    },
    {
      accessorKey: 'facility',
      header: 'Facility(ies)',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[450px]',
      },
      cell: (info) => {
        const { facilityUnitSize, hasMoreFacilities } = info.row
          .original as UnitSize;
        return getFacilitiesName(facilityUnitSize, hasMoreFacilities);
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as UnitSize;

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
      data={unitSizeData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="Unit Size">
        <PermissionButton
          action="Unit Size Create"
          modalKey="create"
          toggleModal={toggleModal}
          permissionsList={permissionsList}
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default UnitSizesTable;
