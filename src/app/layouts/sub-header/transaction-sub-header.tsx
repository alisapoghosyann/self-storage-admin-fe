'use client';

import SelectRangeDate from '@/app/elements/date/rangeDate';
import { usePathname } from 'next/navigation';
import ChangeBased from './change-based';
import ExportTableData from '../../elements/export-csv/export-csv';
import PrintTableData from '@/app/elements/print-button';

const TransactionsSubHeader = () => {
  const pathname = usePathname();
  const isPaymentDuePage = pathname.includes('payment-dues');

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex w-[620px] gap-3">
        <SelectRangeDate />
        {isPaymentDuePage ? <ChangeBased /> : null}
      </div>
      <div className="flex gap-5">
        <PrintTableData />
        <ExportTableData />
      </div>
    </div>
  );
};

export default TransactionsSubHeader;
