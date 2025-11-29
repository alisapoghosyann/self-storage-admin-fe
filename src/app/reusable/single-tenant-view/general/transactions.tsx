import { Text, TextStyle } from '@/app/elements/typography/text';
import SuccessIcon from '@/assets/icons/success.svg';
import ProgressIcon from '@/assets/icons/progress.svg';
import CanseledIcon from '@/assets/icons/canseled.svg';
import { twMerge } from 'tailwind-merge';
import { useGetPaymentTransactions } from '@/api/payment/get-transactions';
import Spinner from '../../spinner';
import { useSearchParams } from 'next/navigation';
import { PaymentTransaction } from '@/types/data-types/transactions';
import getCurrency from '@/helpers/getCurrency';

const StatusIcon = ({ status }: { status: string }) => {
  const styles = 'flex size-10 items-center justify-center rounded-xl';

  switch (status?.toLowerCase()) {
    case 'succeeded':
      return (
        <div className={twMerge('bg-green-50', styles)}>
          <SuccessIcon />
        </div>
      );
    case 'progress':
      return (
        <div className={twMerge('bg-amber-50', styles)}>
          <ProgressIcon />
        </div>
      );
    case 'error':
    case 'canceled':
    case 'failed':
      return (
        <div className={twMerge('bg-pink-50', styles)}>
          <CanseledIcon />
        </div>
      );
    default:
      return <div className={twMerge('bg-gray-100', styles)} />;
  }
};

const SingleTransaction = ({ info }: { info: PaymentTransaction }) => {
  const currencyValue = getCurrency();
  const { transactionDate, status, paymentMethod } = info;
  const formattedDate = new Date(transactionDate).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="flex h-16 w-full items-center justify-between border-b border-gray-100 py-4 last:border-b-0">
      <div className="flex gap-3">
        <StatusIcon status={status} />
        <div>
          <div className="flex gap-1">
            <Text
              className="text-gray-900"
              style={TextStyle.BodySmallSemiBold}
              value="Payment from"
            />
            <Text
              className="text-primary-600"
              style={TextStyle.BodySmallSemiBold}
              value={`****${paymentMethod?.maskedCardNumber || '0000'}`}
            />
          </div>
          <Text
            className="text-gray-500"
            style={TextStyle.BodySmallMedium}
            value={formattedDate}
          />
        </div>
      </div>
      <Text
        className="text-gray-900"
        style={TextStyle.BodySmBold}
        value={`${currencyValue}${info.amountApplied?.toFixed(2) || '0.00'}`}
      />
    </div>
  );
};

const Transactions = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { data, isLoading, error } = useGetPaymentTransactions(id || '');

  return (
    <div className="gap flex h-[calc(100vh-570px)] flex-col gap-2.5">
      {isLoading && (
        <div className="flex items-center justify-center py-10">
          <Spinner />
        </div>
      )}
      {error && (
        <Text
          value="Failed to load transactions."
          className="text-red-600"
          style={TextStyle.BodyBaseLargeSemibold}
        />
      )}
      {!isLoading && !data?.length && !error && (
        <Text
          value="No transactions"
          className="text-gray-500"
          style={TextStyle.BodyBaseLargeSemibold}
        />
      )}
      <div>
        {data?.map((transaction) => (
          <SingleTransaction key={transaction.id} info={transaction} />
        ))}
      </div>
    </div>
  );
};

export default Transactions;
