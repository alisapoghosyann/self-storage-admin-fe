import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import { useSearchParams } from 'next/navigation';
import { addParams } from '@/helpers/add-id-params';
import { ColumnDef } from '@tanstack/react-table';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import { Fee, FeesResponse } from '@/types/data-types/fees';

import dynamic from 'next/dynamic';
import { getFacilitiesName } from '@/helpers/get-facilities-name';
import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

type FeesTableProps = {
  data?: FeesResponse;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
};

const categoryOptions = [
  { label: 'Reservation', value: 'reservation' },
  { label: 'Monthly', value: 'monthly' },
  { label: 'Delinquency', value: 'delinquency' },
  { label: 'Move Out Fees', value: 'moveOutFees' },
];

const FeesTable = ({ data, toggleModal }: FeesTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const { updateFacility } = useFacilityStore();
  const { data: facilitiesData } = useGetFacilities();
  const feeData = data?.data || [];
  const permissionsList = data?.facilityList;

  const handleFeesAction = ({
    row,
    action,
  }: {
    row: Fee;
    action: 'delete' | 'edit';
  }) => {
    if (facilitiesData) {
      updateFacility(facilitiesData);
    }
    addParams(row.id || '', searchParams);
    toggleModal(action, true);
  };

  const selectItems: {
    [key: string]: { onClick: (row: Fee) => void };
  } = {
    Delete: {
      onClick: (row) =>
        handleFeesAction({
          row,
          action: 'delete',
        }),
    },
    Edit: {
      onClick: (row) =>
        handleFeesAction({
          row,
          action: 'edit',
        }),
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'name',
      header: 'Name',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
    },
    {
      accessorKey: 'category',
      header: 'Category',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: (rowData) => {
        const { category } = rowData.row.original as Fee;
        const categoryName = categoryOptions.find(
          (option) => option.value === category,
        );
        return categoryName ? categoryName.label : '';
      },
    },
    {
      accessorKey: 'amount',
      header: 'Amount',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
    },
    {
      accessorKey: 'facilityList',
      header: 'Facility(ies)',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[430px]',
      },
      cell: (info) => {
        const { feesFacilities, hasMoreFacilities } = info.row.original as Fee;
        return getFacilitiesName(feesFacilities, hasMoreFacilities);
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as Fee;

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
      data={feeData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="Fee">
        <PermissionButton
          action="Fee Create"
          modalKey="create"
          toggleModal={toggleModal}
          permissionsList={permissionsList}
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default FeesTable;
