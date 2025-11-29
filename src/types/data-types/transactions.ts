export interface PaymentMethod {
  id: number;
  cardNumber: string;
  paymentMethodType: 'Card' | 'ACH' | string;
  cardType: string | null;
  maskedCardNumber: string | null;
  accountHolderName: string;
  tokenizedAccountNumber: string | null;
  checkNumber: string | null;
  bankAccountNumber: string | null;
  routingNumber: string | null;
  bankNameACH: string | null;
  isPrimary: boolean | null;
  tenantId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export enum TransactionStatusEnum {
  succeeded = 'succeeded',
  failed = 'failed',
}

export enum TransactionTypeEnum {
  RENT_PAYMENT = 'Rent Payment',
  FEES_CHARGE = "Fee's Charge",
  TAXES_CHARGE = "Taxe's Charge",
  REFUND_ISSUED = 'Refund Issued',
  MANUAL_ADJUSTMENT = 'Manual Adjustment',
}

export enum TransactionMethodEnum {
  CARD = 'card',
  US_BANK_ACCOUNT = 'us_bank_account',
  CASH = 'cash',
  CHECK = 'check',
}

export interface PaymentTransaction {
  id: number;
  transactionDate: string;
  transactionType: keyof typeof TransactionTypeEnum;
  currency: string;
  status: keyof typeof TransactionStatusEnum;
  referenceNumber: string | null;
  parentTransactionId: number | null;
  tenantId: number;
  paymentMethodId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  paymentMethod: PaymentMethod;
  amountApplied: number;
}

export interface TransactionData {
  id: number;
  amount: number;
  type: string;
  currency: string;
  status: string;
  referenceNumber: string;
  transactionAmount: number;
  parentTransactionId: number | null;
  tenantId: number;
  facilityId: number;
  paymentMethodId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  parentTransaction: null;
  paymentMethod: PaymentMethod;
  invoiceTransactions: InvoiceItemTransaction[];
  facility: Facility;
  tenant: Tenant;
}

export interface PaymentMethod {
  id: number;
  stripeCustomerId: string;
  stripePaymentMethodId: string;
  last4: string;
  brand: string;
  paymentMethodType: string;
  tenantId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface InvoiceItemTransaction {
  id: number;
  invoiceItemId: number;
  transactionId: number;
  amountApplied: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  invoiceItem: InvoiceItem;
}

export interface InvoiceItem {
  id: number;
  invoiceItemAmount: number;
  invoiceItemPaid: number;
  description: string | null;
  invoiceId: number;
  relatedTo: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  invoice: Invoice;
}

export interface Invoice {
  id: number;
  invoiceNumber: string;
  dueDate: string;
  invoiceType: string;
  invoiceCurrency: string;
  invoiceTotalAmount: number;
  invoiceTotalPaid: number;
  invoicePdfUrl: string | null;
  tenantId: number;
  rentalId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface Facility {
  id: number;
  name: string;
  landingPageImageUrl: string | null;
  facilityLogoImageUrl: string | null;
  externalInsurance: boolean;
  declineInsurance: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface Tenant {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  automatedVerificationId: number | null;
  verificationType: string;
  password: string | null;
  refreshToken: string | null;
  otp: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  companyWebsiteId: number;
}

export interface TransactionsDataResponse {
  data: TransactionData[];
  total: number;
  currentPage: number;
  totalPages: number;
}
