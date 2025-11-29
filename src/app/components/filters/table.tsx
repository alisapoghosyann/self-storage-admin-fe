import Table from '@/app/reusable/table/data-table';
import { useSearchParams } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import ActionIcon from '@/assets/icons/dots.svg';
import { ModalKey } from '@/types/data-types/users';
import { addParams } from '@/helpers/add-id-params';
import { IFilterData, IGetAllFilterReq } from '@/types/data-types/filters';
import Dropdown from '@/app/reusable/popover/dropdown';
import dynamic from 'next/dynamic';
import Toggle from '@/app/reusable/switch/toggle';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import { getFacilitiesName } from '@/helpers/get-facilities-name';
import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

type FacilitiesTableProps = {
  data?: IGetAllFilterReq;
  toggleModal: (key: ModalKey, value: boolean) => void;
};

const FiltersTable = ({ data, toggleModal }: FacilitiesTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const { updateFacility } = useFacilityStore();
  const { data: facilitiesData } = useGetFacilities();
  const filterData = data?.data || [];
  const permissionsList = data?.facilityList;

  const selectItems: {
    [key: string]: { onClick: (facilityName: string) => void };
  } = {
    Delete: {
      onClick: (id: string) => {
        if (facilitiesData) {
          updateFacility(facilitiesData);
        }
        toggleModal('delete', true);
        addParams(String(id), searchParams);
      },
    },
    Edit: {
      onClick: (id: string) => {
        if (facilitiesData) {
          updateFacility(facilitiesData);
        }
        toggleModal('edit', true);
        addParams(String(id), searchParams);
      },
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'name',
      header: 'Filter Name',
      cell: (rowData) => {
        const filter = rowData.row.original as IFilterData;
        return <span className="font-medium text-gray-500">{filter.name}</span>;
      },
    },
    {
      accessorKey: 'isRequired',
      header: 'Is Required',
      cell: (rowData) => {
        const filter = rowData.row.original as IFilterData;

        return <Toggle enabled={filter?.isRequired} onChange={() => {}} />;
      },
    },
    {
      accessorKey: 'facilityNames',
      header: 'Facility(ies)',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: (rowData) => {
        const filter = rowData.row.original as IFilterData;
        return (
          <span className="font-medium">
            {getFacilitiesName(
              filter.facilityFilters,
              filter.hasMoreFacilities,
            )}
          </span>
        );
      },
    },
    {
      accessorKey: 'options',
      header: 'Option(s)',
      meta: {
        type: 'truncate',
        className: 'w-28',
      },
      cell: (rowData) => {
        const filter = rowData.row.original as IFilterData;
        const filteredOptions = filter.filterOptions
          .map((option) => option.name.trim())
          .join(', ');

        return <span className="font-medium">{filteredOptions}</span>;
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as IFilterData;

        return (
          <div className="flex justify-end">
            <Dropdown
              btnClassName="flex justify-end w-full"
              onClick={(title) => selectItems[title].onClick(String(row.id))}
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
      data={filterData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="Filter">
        <PermissionButton
          action="Filter Create"
          modalKey="create"
          permissionsList={permissionsList}
          toggleModal={toggleModal}
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default FiltersTable;
