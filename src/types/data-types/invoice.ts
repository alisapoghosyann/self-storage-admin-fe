import { TenantInfo } from './tenant';
import { TransactionStatusEnum } from './transactions';

enum InvoiceTypeEnum {
  initial = 'initial',
  import = 'import',
  monthly = 'monthly',
}

export interface InvoiceItem {
  id: number;
  invoiceItemAmount: number;
  invoiceItemPaid: number | null;
  description: string;
  triggersDelinquency: boolean;
  invoiceId: number;
  rentalId: number;
}

export interface Invoice {
  id: number;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  invoiceType: string;
  invoiceCurrency: string;
  invoiceTotalAmount: number;
  invoiceTotalPaid: number;
  invoicePdfUrl: string | null;
  tenantId: number;
  invoiceItems: InvoiceItem[];
}

export interface InvoiceResponse {
  data: Invoice[];
  total: number;
  currentPage: number;
  totalPages: number;
}

export interface InvoiceData {
  id: number;
  type: InvoiceTypeEnum;
  currency: string;
  dueDate: string;
  createdAt: string;
  amountDue: number;
  lastPaymentDate: string;
  referenceNumber: string;
  pdfUrl: string | null;
  totalAmount: number;
  totalPaid: number;
  invoiceItems: InvoiceItem[];
  invoiceIds: number[];
  transactions: InvoiceTransaction[];
  rental: RentalInfo;
  rentalId: number;
  tenant: TenantInfo;
  facilityId: {
    id: number;
    name: string;
  };
}

export interface InvoiceItem {
  id: number;
  invoiceItemAmount: number;
  invoiceItemPaid: number | null;
  relatedTo: 'rental' | 'merchandises' | 'fees' | 'insurance';
  description: string;
}

export interface InvoiceTransaction {
  id: number;
  createdAt: string;
  transaction: TransactionDetails;
}

export interface TransactionDetails {
  id: number;
  createdAt: string;
  type: string;
  status: TransactionStatusEnum;
  amount: number;
  referenceNumber: string;
  currency: string;
}

export interface RentalInfo {
  id: number;
  facility: {
    id: number;
    name: string;
  };
}
