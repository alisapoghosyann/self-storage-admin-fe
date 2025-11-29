import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Dropdown from '@/app/reusable/popover/dropdown';
import ChevronUp from '@/assets/icons/chevron-up-white.svg';
import ExportIcon from '@/assets/icons/export.svg';
import { usePathname, useSearchParams } from 'next/navigation';
import exportToCSV from '@/helpers/export-csv-file';
import { getPaymentDuesRental } from '@/api/rental/invoices';
import { getPaymentDuesInvoices } from '@/api/invoice';
import {
  PaymentDuesInvoicesCSVData,
  PaymentDuesRentalCSVData,
  TransactionsCSVData,
} from '@/types/data-types/export-csv';
import { getTransactions } from '@/api/transactions';
import useGetAllParams from '@/hooks/useGetAllParams';
import { getTransactionsFilters } from '@/helpers/transactions-filters';

type ExportDataTypeValue = `${ExportDataTypeEnum}`;
interface IExportActions {
  'Export All': () => void;
  'Export This Page': () => void;
}

enum ExportDataTypeEnum {
  TRANSACTIONS = 'transactions',
  INVOICES = 'invoices',
  RENTAL = 'rental',
}

const ExportTableData = () => {
  const path = usePathname();
  const searchParams = useSearchParams();
  const startDate = searchParams.get('startDate');
  const endDate = searchParams.get('endDate');
  const facilityIds = searchParams.getAll('facilityIds');
  const {
    method,
    statuses,
    type: filterType,
  } = getTransactionsFilters(searchParams);

  const { page, pageSize, search } = useGetAllParams({
    getFacilities: false,
    customParams: false,
  });

  const type = path.includes('transactions')
    ? 'transactions'
    : searchParams.get('based') === 'Invoice Based'
      ? 'invoices'
      : 'rental';

  const getCSVDatasForExport = async ({
    type,
  }: {
    type: ExportDataTypeValue;
  }) => {
    if (type === ExportDataTypeEnum.TRANSACTIONS) {
      const data = await getTransactions({
        allPages: false,
        forCsv: true,
        startDate,
        endDate,
        facilityIds,
        page,
        pageSize,
        search,
        type: filterType,
        method,
        statuses,
      });
      return data?.data as unknown as TransactionsCSVData[];
    }
    if (type === ExportDataTypeEnum.INVOICES) {
      const data = await getPaymentDuesInvoices({
        allPages: false,
        forCsv: true,
        startDate,
        endDate,
        page,
        pageSize,
        search,
        facilityIds,
        statuses,
      });
      return data?.data as unknown as PaymentDuesInvoicesCSVData[];
    }
    if (type === ExportDataTypeEnum.RENTAL) {
      const data = await getPaymentDuesRental({
        allPages: false,
        forCsv: true,
        startDate,
        endDate,
        page,
        pageSize,
        search,
        facilityIds,
        statuses,
      });
      return data?.data as unknown as PaymentDuesRentalCSVData[];
    }
  };

  const exportActions: IExportActions = {
    'Export All': async () => {
      const data = await getCSVDatasForExport({ type });
      if (data) exportToCSV(data, `Export All ${type}`);
    },
    'Export This Page': async () => {
      const data = await getCSVDatasForExport({ type });
      if (data) exportToCSV(data, `Export ${type}`);
    },
  };

  return (
    <div className="relative flex gap-[1px] rounded-xl bg-white">
      <Button
        type="button"
        variant="primary"
        className="flex items-center justify-center gap-2 rounded-r-none p-2"
        onClick={exportActions['Export All']}
      >
        <ExportIcon />
        <Text style={TextStyle.BodySmMedium} value="Export" />
      </Button>
      <Dropdown
        position="bottom"
        items={[{ title: 'Export All' }, { title: 'Export This Page' }]}
        onClick={(title) => {
          exportActions[title as keyof IExportActions]();
        }}
        itemClassName="mb-2 -translate-x-6"
        poper={
          <Button
            type="button"
            className="flex items-center justify-center rounded-l-none px-0 py-2 active:border-none"
          >
            <ChevronUp className="rotate-180" />
          </Button>
        }
      />
    </div>
  );
};

export default ExportTableData;
