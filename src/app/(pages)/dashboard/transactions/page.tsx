import TransactionsPage from '@/app/components/transactions';
import Spinner from '@/app/reusable/spinner';
import { Suspense } from 'react';

const Transactions = () => {
  return (
    <div className="mb-[32px] h-full min-h-[calc(100vh-210px)] rounded-3xl bg-white p-6 shadow-gray">
      <Suspense fallback={<Spinner />}>
        <TransactionsPage />
      </Suspense>
    </div>
  );
};

export default Transactions;
