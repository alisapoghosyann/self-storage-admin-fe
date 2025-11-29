import {
  TransactionMethodEnum,
  TransactionStatusEnum,
  TransactionTypeEnum,
} from '@/types/data-types/transactions';

export const transactionsFiltersStatus = [
  {
    value: TransactionStatusEnum.succeeded,
    label: 'Succeeded',
  },
  {
    value: TransactionStatusEnum.failed,
    label: 'Failed',
  },
];

export const transactionsFiltersType = [
  {
    value: TransactionTypeEnum.RENT_PAYMENT,
    label: TransactionTypeEnum.RENT_PAYMENT,
  },
  {
    value: TransactionTypeEnum.FEES_CHARGE,
    label: TransactionTypeEnum.FEES_CHARGE,
  },
  {
    value: TransactionTypeEnum.TAXES_CHARGE,
    label: TransactionTypeEnum.TAXES_CHARGE,
  },
  {
    value: TransactionTypeEnum.REFUND_ISSUED,
    label: TransactionTypeEnum.REFUND_ISSUED,
  },
  {
    value: TransactionTypeEnum.MANUAL_ADJUSTMENT,
    label: TransactionTypeEnum.MANUAL_ADJUSTMENT,
  },
];

export const transactionsFiltersMethods = [
  {
    value: TransactionMethodEnum.CARD,
    label: 'Card',
  },
  {
    value: TransactionMethodEnum.US_BANK_ACCOUNT,
    label: 'US Bank Account',
  },
  {
    value: TransactionMethodEnum.CASH,
    label: 'Cash',
  },
  {
    value: TransactionMethodEnum.CHECK,
    label: 'Check',
  },
];

export const transactionsFiltersList = [
  {
    value: 'statuses',
    label: 'Status(es)',
    placeHolder: 'Select Status(es)',
    options: transactionsFiltersStatus,
  },
  {
    value: 'type',
    label: 'Type(s)',
    placeHolder: 'Select Type(s)',
    options: transactionsFiltersType,
  },
  {
    value: 'method',
    label: 'Method(s)',
    placeHolder: 'Select Method(s)',
    options: transactionsFiltersMethods,
  },
];
