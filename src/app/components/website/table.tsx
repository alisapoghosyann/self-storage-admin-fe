import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import { useSearchParams } from 'next/navigation';
import { addParams } from '@/helpers/add-id-params';
import { ColumnDef } from '@tanstack/react-table';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import {
  IWebsitesResponseItem,
  WebsiteTableProps,
} from '@/types/data-types/website';
import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

const WebsiteTable = ({ data, toggleModal }: WebsiteTableProps) => {
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const { updateFacility } = useFacilityStore();
  const { data: facilities } = useGetFacilities();

  const websitesData = data?.data || [];

  const handleWebsiteAction = async ({
    row,
    action,
  }: {
    row: IWebsitesResponseItem;
    action: 'delete' | 'edit';
  }) => {
    if (facilities) {
      await updateFacility(facilities);
    }
    addParams(String(row.id) || '', searchParams);
    toggleModal(action, true);
  };

  const selectItems: {
    [key: string]: { onClick: (row: IWebsitesResponseItem) => void };
  } = {
    Delete: {
      onClick: (row) =>
        handleWebsiteAction({
          row,
          action: 'delete',
        }),
    },
    Edit: {
      onClick: (row) =>
        handleWebsiteAction({
          row,
          action: 'edit',
        }),
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'websiteLogo',
      header: 'Website Logo',
      cell: (rowData) => {
        const website = rowData.row.original as IWebsitesResponseItem;

        return (
          website.faviconImage && (
            <Image
              width={120}
              height={120}
              className="size-[120px] rounded-lg object-cover"
              priority
              alt={website.url || ''}
              src={website.faviconImage}
            />
          )
        );
      },
    },
    {
      accessorKey: 'url',
      header: 'URL',
      meta: {
        type: 'truncate',
        className: 'w-60',
      },
      cell: (info) => {
        return info.getValue() as string;
      },
    },
    {
      accessorKey: 'recipientEmail',
      header: 'Recipient Email',

      cell: (info) => {
        return (
          <span className="font-medium text-gray-500">
            {info.getValue() as string}
          </span>
        );
      },
    },
    {
      accessorKey: 'senderEmail',
      header: 'Sender Email',
      cell: (info) => {
        return (
          <span className="font-medium text-gray-500">
            {info.getValue() as string}
          </span>
        );
      },
    },
    {
      accessorKey: 'facilityList',
      header: 'Facility(ies)',
      meta: {
        type: 'truncate',
        className: 'w-80',
      },
      cell: (info) => {
        const website = info.row.original as IWebsitesResponseItem;

        const facilityNames = website?.facilityWebsites
          ?.map((ff) => ff.facility?.name)
          .filter(Boolean)
          .join(', ');

        return facilityNames;
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as IWebsitesResponseItem;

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
      data={websitesData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo total={total} totalTitle="Company Website">
        <PermissionButton
          action="Company Website Create"
          modalKey="create"
          toggleModal={toggleModal}
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default WebsiteTable;
