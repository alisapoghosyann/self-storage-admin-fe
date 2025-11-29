'use client';
import Table from '@/app/reusable/table/data-table';
import Dropdown from '@/app/reusable/popover/dropdown';
import ActionIcon from '@/assets/icons/dots.svg';
import {
  FacilitiesResponseData,
  FacilityResponse,
} from '@/types/data-types/facilities';
import { useSearchParams } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import { ModalKey } from '@/types/data-types/users';
import { addParams } from '@/helpers/add-id-params';
import Tag from '@/app/elements/tags/tag';
import Tooltip from '@/app/reusable/tooltip/tooltip';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import { Text, TextStyle } from '@/app/elements/typography/text';
import dynamic from 'next/dynamic';
import useGetAllParams from '@/hooks/useGetAllParams';
import { useFacilityStore } from '@/store/zustand/facility';
import { useGetAllFacilitiesFromDB } from '@/api/indexed-db/facilities';

type FacilitiesTableProps = {
  data?: FacilitiesResponseData;
  toggleModal: (key: ModalKey, value: boolean) => void;
};

const PermissionButton = dynamic(
  () => import('../../reusable/permission-button'),
  {
    ssr: false,
  },
);

const FacilitiesTable = ({ data, toggleModal }: FacilitiesTableProps) => {
  const searchParams = useSearchParams();
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const facilitiesData = data?.data || [];
  const { data: facilities } = useGetAllFacilitiesFromDB();
  const { updateFacility } = useFacilityStore();
  const { page: currentPage, pageSize } = useGetAllParams({
    getFacilities: false,
  });
  const selectItems: {
    [key: string]: { onClick: (facilityId: string) => void };
  } = {
    Delete: {
      onClick: (facilityId: string) => {
        toggleModal('delete', true);
        addParams(facilityId, searchParams, 'facilityId');
      },
    },
    Edit: {
      onClick: (facilityId: string) => {
        toggleModal('edit', true);
        addParams(facilityId, searchParams, 'facilityId');
      },
    },
  };

  const items = [{ title: 'Edit' }, { title: 'Delete' }];

  const addWebsite = ({ id }: { id: string }) => {
    toggleModal('view', true);
    addParams(id, searchParams, 'facilityId');
    if (facilities) {
      updateFacility(facilities);
    }
  };

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'name',
      header: 'Name',
      cell: (rowData) => {
        const facility = rowData.row.original as FacilityResponse;

        return (
          <Text
            className="text-gray-500"
            style={TextStyle.BodyBaseLargeMedium}
            value={facility.name}
          />
        );
      },
    },
    {
      accessorKey: 'webiste',
      header: 'Website',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[200px]',
      },
      cell: (rowData) => {
        const facility = rowData.row.original as FacilityResponse;

        if (facility?.facilityWebsites?.length) {
          const isValidUrl = facility?.facilityWebsites.map(
            ({ website }) => website?.url,
          );

          return isValidUrl.map((el, idx) => {
            return (
              <a key={idx} href={el} target="_blank">
                {el}
              </a>
            );
          });
        } else {
          return (
            <div
              onClick={() => addWebsite(rowData.row.original as { id: string })}
            >
              <Text
                className="cursor-pointer text-primary-400"
                style={TextStyle.BodyBaseLargeMedium}
                value="Set Website"
              />
            </div>
          );
        }
      },
    },
    {
      accessorKey: 'address',
      header: 'Address',
      meta: {
        type: 'truncate',
        className: 'w-full max-w-[200px]',
      },
      cell: (rowData) => {
        const facility = rowData.row.original as FacilityResponse;
        if (!facility.address || !facility.address.length) return 'N/A';
        return `${facility.address?.[0]?.streetAddress}, ${facility.address?.[0]?.city}, ${facility.address?.[0]?.state}, ${facility.address?.[0]?.postalCode}`;
      },
    },
    {
      accessorKey: 'workingHours',
      header: 'Working Hours',
      cell: (rowData) => {
        const facility = rowData.row.original as FacilityResponse;
        return (
          <div className="flex items-center gap-4">
            {facility.workingHours
              .slice(0, 2)
              .map(({ id, weekday, from, to }) => (
                <div
                  key={`${id}-${weekday}`}
                  className="flex items-center gap-4"
                >
                  <Tag key={`${id}-${weekday}-${from}`}>
                    {weekday}: {from}-{to}
                  </Tag>
                </div>
              ))}
            {facility.workingHours.length > 2 && (
              <Tooltip
                message={facility.workingHours
                  .slice(2)
                  .map(({ weekday, from, to }) => `${weekday}:${from}-${to}`)
                  .join(', ')}
                tooltipClassName="right-0"
                tooltipArrowClassName="left-[calc(100%-22px)]"
              >
                <Tag>+{facility.workingHours.length - 2}</Tag>
              </Tooltip>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: 'action',
      header: '',
      cell: (rowData) => {
        const row = rowData.row.original as FacilityResponse;
        const facilityId = row.id.toString();
        return (
          <div className="flex justify-end">
            <Dropdown
              btnClassName="flex justify-end"
              onClick={(title) => selectItems[title].onClick(facilityId)}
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
      data={facilitiesData}
      pagination={{
        currentPage: currentPage || 1,
        totalPages,
        total,
        pageSize: pageSize || 10,
      }}
    >
      <TableHeaderInfo total={-1} totalTitle="Facilities are listed below.">
        <PermissionButton
          action="Facility Create"
          modalKey="create"
          toggleModal={toggleModal}
          title="Create"
        />
      </TableHeaderInfo>
    </Table>
  );
};

export default FacilitiesTable;
