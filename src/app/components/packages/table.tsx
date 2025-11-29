import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import { useSearchParams } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import { Package, PackageResponse } from '@/types/data-types/packages';
import { addParams } from '@/helpers/add-id-params';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';
import dynamic from 'next/dynamic';
import TableHeaderInfo from '@/app/reusable/table-header-info';

import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { hasPermissionForAllFacilities } from '@/helpers/has-permission-for-all-facilities';
import getCurrency from '@/helpers/getCurrency';

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

interface IgetFacilitiesWithEditPermission {
  facility: { id: number };
  inUse?: boolean;
}

type PackagesTableProps = {
  data?: PackageResponse;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
};

const PackagesTable = ({ data, toggleModal }: PackagesTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const packagesData = data?.data || [];
  const permissionsList = data?.facilityList;
  const { updateFacility } = useFacilityStore();
  const { data: facilities } = useGetFacilities();
  const currencyValue = getCurrency();

  const getFacilitiesWithPermission = (
    row: IgetFacilitiesWithEditPermission,
    action: string,
  ) => {
    const currentFacilities = [String(row.facility.id)];

    const result = hasPermissionForAllFacilities({
      action: `Package ${action}`,
      permissionsList,
      currentFacilities,
      updateFacility,
      allActiveFacilities: facilities,
      toggleModal,
      currentPage: 'Package',
      inUse: row.inUse,
    });
    return result;
  };

  const handlePackageAction = ({
    row,
    action,
  }: {
    row: Package;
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
    [key: string]: { onClick: (row: Package) => void };
  } = {
    Delete: {
      onClick: (row) =>
        handlePackageAction({
          row,
          action: 'delete',
        }),
    },
    Edit: {
      onClick: (row) => {
        handlePackageAction({
          row,
          action: 'edit',
        });
        addParams(String(row.id), searchParams);
      },
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];
  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'name',
      header: 'Package Name',
      meta: {
        type: 'truncate',
        className: 'w-36',
      },
      cell: (info) => info.getValue() as string,
    },
    {
      accessorKey: 'facility',
      header: 'Facility',
      meta: {
        type: 'truncate',
        className: 'w-36',
      },
      cell: (rowData) => {
        const unit = rowData.row.original as Package;
        const facilityName = unit?.facility?.name;

        return facilityName;
      },
    },
    {
      accessorKey: 'dimension',
      header: 'Dimension',
      meta: {
        type: 'truncate',
        className: 'w-36',
      },
      cell: (info) => {
        const unitDimension = (info.row.original as Package).unitDimension;

        return `${unitDimension?.x}x${unitDimension?.y}x${unitDimension?.z}`;
      },
    },
    {
      accessorKey: 'price',
      header: 'Price',
      meta: {
        type: 'truncate',
        className: 'w-80',
      },
      cell: (info) => {
        const packageTypes = (info.row.original as Package).packageTypes;

        const prices =
          packageTypes
            ?.map(
              (type) =>
                `${currencyValue}${type.exampleUnit.pricingGroup.basePrice}`,
            )
            .join(' | ') || 'N/A';

        return prices || 'N/A';
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as Package;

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
      data={packagesData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="Storage Unit Package">
        <PermissionButton
          action="Package Create"
          modalKey="create"
          toggleModal={toggleModal}
          permissionsList={permissionsList}
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default PackagesTable;
