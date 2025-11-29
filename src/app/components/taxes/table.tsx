import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import { useSearchParams } from 'next/navigation';
import { addParams } from '@/helpers/add-id-params';
import { ColumnDef } from '@tanstack/react-table';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import { TaxsResponse, TaxData } from '@/types/data-types/tax';
import dynamic from 'next/dynamic';
const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);
import TableHeaderInfo from '@/app/reusable/table-header-info';
import { getFacilitiesName } from '@/helpers/get-facilities-name';
import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';

type TaxesTableProps = {
  data?: TaxsResponse;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
};

const TaxesTable = ({ data, toggleModal }: TaxesTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const { updateFacility } = useFacilityStore();
  const { data: facilitiesData } = useGetFacilities();
  const taxesData = data?.data || [];

  const handleTaxesAction = ({
    row,
    action,
  }: {
    row: TaxData;
    action: 'delete' | 'edit';
  }) => {
    if (facilitiesData) {
      updateFacility(facilitiesData);
    }
    addParams(row.id || '', searchParams);
    toggleModal(action, true);
  };

  const selectItems: {
    [key: string]: { onClick: (row: TaxData) => void };
  } = {
    Delete: {
      onClick: (row) =>
        handleTaxesAction({
          row,
          action: 'delete',
        }),
    },
    Edit: {
      onClick: (row) =>
        handleTaxesAction({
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
      accessorKey: 'rentalRate',
      header: 'Rental Tax Rate',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: (info) => {
        const rowData = info.row.original as TaxData;
        return rowData.rentalRate ? `${rowData.rentalRate}%` : 'N/A';
      },
    },
    {
      accessorKey: 'merchandiseRate',
      header: 'Merchandise Tax Rate',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: (info) => {
        const rowData = info.row.original as TaxData;
        return rowData.merchandiseRate ? `${rowData.merchandiseRate}%` : 'N/A';
      },
    },
    {
      accessorKey: 'feeRate',
      header: 'Fee Tax Rate',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: (info) => {
        const rowData = info.row.original as TaxData;
        return rowData.feeRate ? `${rowData.feeRate}%` : 'N/A';
      },
    },
    {
      accessorKey: 'taxableInvoiceItems',
      header: 'Taxable Invoice Items',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[430px]',
      },
      cell: (info) => {
        const rowData = info.row.original as TaxData;
        const merchandiseName = rowData.merchandiseRate ? 'Merchandise' : '';
        const feeName = rowData.feeRate ? 'Fee' : '';
        const rentalName = rowData.rentalRate ? 'Rental' : '';
        const combinedRatenames = [merchandiseName, feeName, rentalName].filter(
          (name) => name,
        );
        return combinedRatenames.join(', ');
      },
    },
    {
      accessorKey: 'taxesFacilities',
      header: 'Facility(ies)',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[430px]',
      },

      cell: (info) => {
        const facilityNames = info.row.original as TaxData;
        return getFacilitiesName(
          facilityNames.taxesFacilities,
          facilityNames.hasMoreFacilities,
        );
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as TaxData;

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
      data={taxesData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="Tax">
        <PermissionButton
          action="Tax Create"
          modalKey="create"
          toggleModal={toggleModal}
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default TaxesTable;
