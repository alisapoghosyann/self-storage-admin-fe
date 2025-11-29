import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import { useSearchParams } from 'next/navigation';
import { addParams } from '@/helpers/add-id-params';
import { ColumnDef } from '@tanstack/react-table';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import { Dimension, DimensionsResponse } from '@/types/data-types/dimensions';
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
import { getFacilitiesName } from '@/helpers/get-facilities-name';
import { hasPermissionForAllFacilities } from '@/helpers/has-permission-for-all-facilities';

type DimensionsTableProps = {
  data?: DimensionsResponse;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
};

interface UnitDimensionsFacility {
  facility: { id: number };
}
interface IgetFacilitiesWithEditPermission {
  unitDimensionsFacility: UnitDimensionsFacility[];
  hasMoreFacilities: boolean;
  inUse: boolean;
}

const DimensionsTable = ({ data, toggleModal }: DimensionsTableProps) => {
  const { updateFacility } = useFacilityStore();
  const { data: facilities } = useGetFacilities();

  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const dimensionData = data?.data || [];

  const permissionsList = data?.facilityList;

  const getFacilitiesWithPermission = (
    row: IgetFacilitiesWithEditPermission,
    action: string,
  ) => {
    const currentFacilities = row.unitDimensionsFacility.map(
      (item: { facility: { id: number } }) => String(item.facility.id),
    );

    const result = hasPermissionForAllFacilities({
      action: `Unit Dimensions ${action}`,
      permissionsList,
      currentFacilities,
      hasMoreFacilities: row.hasMoreFacilities,
      updateFacility,
      allActiveFacilities: facilities,
      toggleModal,
      currentPage: 'Unit Dimension',
      inUse: row.inUse,
    });
    return result;
  };

  const handleDimensionAction = ({
    row,
    action,
  }: {
    row: Dimension;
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
    [key: string]: { onClick: (row: Dimension) => void };
  } = {
    Delete: {
      onClick: (row) =>
        handleDimensionAction({
          row,
          action: 'delete',
        }),
    },
    Edit: {
      onClick: (row) =>
        handleDimensionAction({
          row,
          action: 'edit',
        }),
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'x',
      header: 'Length (X)',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: (info) => (info.getValue() as number).toFixed(2),
    },
    {
      accessorKey: 'y',
      header: 'Width (Y)',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: (info) => (info.getValue() as number).toFixed(2),
    },
    {
      accessorKey: 'z',
      header: 'Height (Z)',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: (info) => (info.getValue() as number).toFixed(2),
    },
    {
      accessorKey: 'facilityList',
      header: 'Facility(ies)',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[430px]',
      },
      cell: (info) => {
        const { unitDimensionsFacility, hasMoreFacilities } = info.row
          .original as Dimension;
        return getFacilitiesName(unitDimensionsFacility, hasMoreFacilities);
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as Dimension;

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
      data={dimensionData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="Dimension">
        <PermissionButton
          action="Unit Dimensions Create"
          modalKey="create"
          toggleModal={toggleModal}
          permissionsList={permissionsList}
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default DimensionsTable;
