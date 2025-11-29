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
import Status from '@/app/reusable/single-tenant-view/general/status';
import { TransactionsDataResponse } from '@/types/data-types/transactions';
import { useFacilityStore } from '@/store/zustand/facility';
import { useGetFacilities } from '@/api/indexed-db/facilities';
import getCurrency from '@/helpers/getCurrency';

type TransactionsTableProps = {
  data?: TransactionsDataResponse;
  toggleModal: (key: ModalKey, value: boolean) => void;
};

const TransactionsTable = ({ data, toggleModal }: TransactionsTableProps) => {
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
      accessorKey: 'transactionDate',
      header: 'Transaction Date',
      cell: ({ row }) => {
        const { createdAt } =
          row.original as TransactionsDataResponse['data'][0];
        const date = new Date(createdAt);

        return (
          <Text
            value={date.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
          />
        );
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const { status } = row.original as TransactionsDataResponse['data'][0];
        return <Status status={status} />;
      },
    },
    {
      accessorKey: 'transactionType',
      header: 'Transaction Type',
      cell: ({ row }) => {
        const { type } = row.original as TransactionsDataResponse['data'][0];
        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
            value={type}
          />
        );
      },
    },
    {
      accessorKey: 'paymentMethod',
      header: 'Payment Method',
      cell: ({ row }) => {
        const { paymentMethod } =
          row.original as TransactionsDataResponse['data'][0];
        const { brand, last4 } = paymentMethod;

        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
            value={`${brand} *${last4}`}
          />
        );
      },
    },
    {
      accessorKey: 'accountFrom',
      header: 'Account From',
      cell: ({ row }) => {
        const { tenant } = row.original as TransactionsDataResponse['data'][0];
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
      accessorKey: 'nameSurname',
      header: 'Name Surname',
      cell: ({ row }) => {
        const { tenant } = row.original as TransactionsDataResponse['data'][0];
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
      accessorKey: 'facility',
      header: 'Facility',
      cell: ({ row }) => {
        const { facility } =
          row.original as TransactionsDataResponse['data'][0];
        const facilityName = facility.name;

        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
            value={facilityName}
          />
        );
      },
    },
    {
      accessorKey: 'rentalId',
      header: 'Rental ID',
      cell: ({ row }) => {
        const { invoiceTransactions } =
          row.original as TransactionsDataResponse['data'][0];
        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-primary-600"
            value={
              invoiceTransactions?.[0]?.invoiceItem?.invoice?.rentalId || 'N/A'
            }
          />
        );
      },
    },
    {
      accessorKey: 'invoiceId',
      header: 'Invoice  ID',
      cell: ({ row }) => {
        const { invoiceTransactions } =
          row.original as TransactionsDataResponse['data'][0];

        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-primary-600"
            value={invoiceTransactions?.[0]?.invoiceItemId || 'N/A'}
          />
        );
      },
    },
    {
      accessorKey: 'amountPaid',
      header: 'Amount Paid',
      cell: ({ row }) => {
        const { amount } = row.original as TransactionsDataResponse['data'][0];
        return (
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            className="text-gray-500"
            value={`${currency}${(amount / 100).toFixed(2)}` || 'N/A'}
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

export default TransactionsTable;
