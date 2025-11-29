import { TransactionStatusEnum } from './transactions';

type CSVData = {
  email: string;
  firstname: string;
  lastname: string;
  accountTo: string;
  accountFrom: string;
  facility: string;
  rentalId: number;
};

export type PaymentDuesRentalCSVData = CSVData & {
  dueDate: string;
  amountDue: string;
  lastPaymentDate: string;
  outstandingInvoices: string;
};

export type TransactionsCSVData = CSVData & {
  createdAt: string;
  status: TransactionStatusEnum;
  type: string;
  card: string;
  invoiceId: number;
  amountPaid: string;
};

export type PaymentDuesInvoicesCSVData = CSVData & {
  createdAt: string;
  status: TransactionStatusEnum;
  type: string;
  card: string;
  invoiceId: number;
  amountPaid: string;
};
