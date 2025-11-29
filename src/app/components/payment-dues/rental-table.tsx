'use client';

import Table from '@/app/reusable/table/data-table';
import { useSearchParams } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { ModalKey } from '@/types/data-types/users';
import TableHeaderInfo from '@/app/reusable/table-header-info';
import GrayFilterIcon from '@/assets/icons/filter-gray.svg';
import PrimaryFilterIcon from '@/assets/icons/filter.svg';
import Tag from '@/app/elements/tags/tag';
import getInUseFiltersCount from '@/helpers/get-in-use-filters-count';
import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import { InvoiceData, InvoiceResponse } from '@/types/data-types/invoice';
import getCurrency from '@/helpers/getCurrency';

type PaymentDuesTableProps = {
  data?: InvoiceResponse;
  toggleModal: (key: ModalKey, value: boolean) => void;
};

const PaymentDuesRentalTable = ({
  data,
  toggleModal,
}: PaymentDuesTableProps) => {
  const currency = getCurrency();
  const searchParams = useSearchParams();
  const pageSizeParam = searchParams.get('pageSize');
  const pageParam = searchParams.get('page');
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : 10;
  const totalPages = data?.totalPages || 0;
  const total = data?.total || 0;
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const { updateFacility, facilityData } = useFacilityStore();
  const { data: facilities } = useGetFacilities();

  const transactionsData = data?.data || [];

  const inUseFiltersCount = getInUseFiltersCount(true);

  const handleOpenFilter = () => {
    if (!facilityData?.length) updateFacility(facilities || []);
    toggleModal('filter', true);
  };

  const columns: ColumnDef<unknown>[] = [
    {
      accessorKey: 'rentalId',
      header: 'Rental ID',
      cell: ({ row }) => {
        const { rentalId } = row.original as InvoiceData;

        return (
          <Text
            value={`#${rentalId}`}
            style={TextStyle.BodyBaseLargeMedium}
            className="text-primary-600"
          />
        );
      },
    },
    {
      accessorKey: 'dueDate',
      header: 'Due Date',
      cell: ({ row }) => {
        const { dueDate: date } = row.original as InvoiceData;
        const dueDate = new Date(date);
        const today = new Date();

        const diffTime = dueDate.getTime() - today.getTime();
        const notPaidDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        return (
          <div className="flex gap-1">
            <Text
              style={TextStyle.BodyBaseLargeMedium}
              className="text-gray-500"
              value={dueDate.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            />
            {notPaidDays < 0 ? (
              <Text
                style={TextStyle.BodyBaseLargeMedium}
                className="text-red-600"
                value={`(${-notPaidDays} days ago)`}
              />
            ) : null}
          </div>
        );
      },
      meta: {
        type: 'truncate',
        className: 'w-auto',
      },
    },
    {
      accessorKey: 'amountDue',
      header: 'Amount Due',
      cell: ({ row }) => {
        const { amountDue } = row.original as InvoiceData;

        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
            value={`${currency}${(amountDue / 100).toFixed(2)}`}
          />
        );
      },
    },
    {
      accessorKey: 'tenant',
      header: 'Tenant',
      cell: ({ row }) => {
        const { tenant } = row.original as InvoiceData;
        const { firstName, lastName, email } = tenant;
        return (
          <div>
            <Text
              value={`${firstName} ${lastName}`}
              style={TextStyle.BodyBaseLargeSemibold}
              className="text-gray-900"
            />
            <Text
              value={email}
              style={TextStyle.BodySmallMedium}
              className="text-gray-500"
            />
          </div>
        );
      },
    },
    {
      accessorKey: 'lastPaymentDate',
      header: 'Last Payment Date',
      cell: ({ row }) => {
        const { lastPaymentDate } = row.original as InvoiceData;
        const date = new Date(lastPaymentDate).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });

        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
            value={date}
          />
        );
      },
    },
    {
      accessorKey: 'facility',
      header: 'Facility',
      cell: ({ row }) => {
        const { facilityId } = row.original as InvoiceData;

        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
            value={facilityId.name}
          />
        );
      },
    },
    {
      accessorKey: 'accountFrom',
      header: 'Account From',
      cell: ({ row }) => {
        const { tenant } = row.original as InvoiceData;
        const { firstName, lastName } = tenant;
        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-primary-600"
            value={`${firstName} ${lastName}`}
          />
        );
      },
    },
    {
      accessorKey: 'accountTo',
      header: 'Account To',
      cell: () => {
        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-primary-600"
            value="CubeWiser"
          />
        );
      },
    },
    {
      accessorKey: 'outstandingInvoices',
      header: 'Outstanding Invoices',
      cell: ({ row }) => {
        const { invoiceIds } = row.original as InvoiceData;

        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-primary-600"
            value={`${invoiceIds.join(', ')}`}
          />
        );
      },
    },
  ];

  return (
    <Table
      columns={columns}
      data={transactionsData}
      pagination={{
        currentPage,
        totalPages,
        total,
        pageSize,
      }}
    >
      <TableHeaderInfo showFilter total={total} totalTitle="Payment">
        {!!inUseFiltersCount ? (
          <Tag
            onClick={handleOpenFilter}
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
            onClick={handleOpenFilter}
          >
            <GrayFilterIcon />
            <Text
              className="text-gray-500"
              style={TextStyle.BodySmMedium}
              value="Filter"
            />
          </div>
        )}
        <></>
      </TableHeaderInfo>
    </Table>
  );
};

export default PaymentDuesRentalTable;
