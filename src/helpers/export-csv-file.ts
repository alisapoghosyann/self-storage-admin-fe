import {
  PaymentDuesInvoicesCSVData,
  PaymentDuesRentalCSVData,
  TransactionsCSVData,
} from '@/types/data-types/export-csv';
import { toast } from 'react-toastify';

const exportToCSV = async (
  data:
    | TransactionsCSVData[]
    | PaymentDuesRentalCSVData[]
    | PaymentDuesInvoicesCSVData[],
  fileName: string,
) => {
  if (!data?.length) {
    toast.error('No data to export');
    return;
  }

  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(','),
    ...data.map((row: { [key: string]: string | number }) => {
      return headers.map((field) => JSON.stringify(row[field] ?? '')).join(',');
    }),
  ];

  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${fileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default exportToCSV;
