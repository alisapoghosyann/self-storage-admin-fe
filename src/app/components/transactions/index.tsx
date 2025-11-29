'use client';

import NoData from '@/app/reusable/no-data';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import Spinner from '@/app/reusable/spinner';
import { useModalState } from '@/hooks/useModalState';
import { Suspense } from 'react';
import TransactionsTable from './table';
import { useTransactions } from '@/api/transactions';
import TransactionDrawners from './drawners';

const TenantsContent = () => {
  const { modalState, toggleModal } = useModalState();
  const { data, isPending } = useTransactions();

  const transactionsData = data?.data || [];

  return (
    <div className="flex flex-col gap-3">
      <TransactionDrawners toggleModal={toggleModal} modalState={modalState} />
      <TransactionsTable toggleModal={toggleModal} data={data} />
      {isPending ? <Skeleton /> : transactionsData.length ? null : <NoData />}
    </div>
  );
};

const TransactionsPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <TenantsContent />
    </Suspense>
  );
};

export default TransactionsPage;
