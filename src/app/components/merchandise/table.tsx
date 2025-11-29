import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import { useSearchParams } from 'next/navigation';
import { addParams } from '@/helpers/add-id-params';
import { ColumnDef } from '@tanstack/react-table';
import { ModalKey, NoPermissionState } from '@/types/data-types/users';

import {
  MerchandiseResponse,
  Merchandise as MerchandiseValue,
} from '@/types/data-types/merchandise';
import Image from 'next/image';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import dynamic from 'next/dynamic';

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
interface MerchandiseFacility {
  facility: { id: number };
  facilityId?: number;
}
interface IgetFacilitiesWithEditPermission {
  facilityMerchandises: MerchandiseFacility[];
  hasMoreFacilities: boolean;
  inUse: boolean;
}

type MerchandisesTableProps = {
  data?: MerchandiseResponse;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
};

const MerchandisesTable = ({ data, toggleModal }: MerchandisesTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const merchandisesData = data?.data || [];
  const permissionsList = data?.facilityList;
  const { updateFacility } = useFacilityStore();
  const { data: facilities } = useGetFacilities();

  const getFacilitiesWithPermission = (
    row: IgetFacilitiesWithEditPermission,
    action: string,
  ) => {
    const currentFacilities = row.facilityMerchandises.map(
      (item: { facilityId?: number }) => String(item?.facilityId),
    );

    const result = hasPermissionForAllFacilities({
      action: `Merchandise ${action}`,
      permissionsList,
      currentFacilities,
      hasMoreFacilities: row.hasMoreFacilities,
      updateFacility,
      allActiveFacilities: facilities,
      toggleModal,
      currentPage: 'Merchandise',
      inUse: row.inUse,
    });
    return result;
  };

  const handleMerchandiseAction = ({
    row,
    action,
  }: {
    row: MerchandiseValue;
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
    [key: string]: { onClick: (row: MerchandiseValue) => void };
  } = {
    Delete: {
      onClick: (row) =>
        handleMerchandiseAction({
          row,
          action: 'delete',
        }),
    },
    Edit: {
      onClick: (row) =>
        handleMerchandiseAction({
          row,
          action: 'edit',
        }),
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'merchandiseImageUrl',
      header: 'Images',
      cell: (rowData) => {
        const merchandise = rowData.row.original as MerchandiseValue;

        return (
          merchandise.merchandiseImageUrl && (
            <Image
              width={120}
              height={120}
              className="size-[120px] rounded-lg object-cover"
              priority
              alt={merchandise.name}
              src={merchandise.merchandiseImageUrl}
            />
          )
        );
      },
    },
    {
      accessorKey: 'name',
      header: 'Name',
      meta: {
        type: 'truncate',
        className: 'w-40',
      },
      cell: (rowData) => {
        const merchandise = rowData.row.original as MerchandiseValue;
        return merchandise.name;
      },
    },
    {
      accessorKey: 'facilityMerchandises',
      header: 'Facility(ies)',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[600px]',
      },
      cell: (rowData) => {
        const { facilityMerchandises, hasMoreFacilities } = rowData.row
          .original as MerchandiseValue;
        const facilities = facilityMerchandises.map((elem) => {
          return {
            facility: { name: elem.facilityName },
          };
        });

        return getFacilitiesName(facilities, hasMoreFacilities);
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as MerchandiseValue;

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
      data={merchandisesData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="Merchandise">
        <PermissionButton
          action="Merchandise Create"
          modalKey="create"
          toggleModal={toggleModal}
          permissionsList={permissionsList}
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default MerchandisesTable;
