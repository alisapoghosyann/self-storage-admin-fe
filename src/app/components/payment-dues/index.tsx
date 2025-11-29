'use client';

import NoData from '@/app/reusable/no-data';
import Skeleton from '@/app/reusable/skeleton/skeleton';
import Spinner from '@/app/reusable/spinner';
import { useModalState } from '@/hooks/useModalState';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import TransactionDrawners from './drawners';
import { usePaymentDuesInvoices } from '@/api/invoice';
import PaymentDuesInviocesTable from './invoices-table';
import PaymentDuesRentalTable from './rental-table';
import { usePaymentDuesRental } from '@/api/rental/invoices';

const PaymentDuesContent = () => {
  const { modalState, toggleModal } = useModalState();
  const searchParams = useSearchParams();
  const isBasedInvoices = searchParams.get('based') === 'Invoice Based';

  const { data: invoicesData, isPending: isPendingInvoices } =
    usePaymentDuesInvoices({
      isInvoice: isBasedInvoices,
    });
  const paymentDuesInvoicesData = invoicesData?.data || [];
  const { data: rentalData, isPending: isPendingRental } = usePaymentDuesRental(
    {
      isRental: !isBasedInvoices,
    },
  );
  const paymentDuesRentalData = rentalData?.data || [];

  return (
    <div className="flex flex-col gap-3">
      <TransactionDrawners toggleModal={toggleModal} modalState={modalState} />
      {isBasedInvoices ? (
        <PaymentDuesInviocesTable
          toggleModal={toggleModal}
          data={invoicesData}
        />
      ) : (
        <PaymentDuesRentalTable toggleModal={toggleModal} data={rentalData} />
      )}
      {isBasedInvoices ? (
        isPendingInvoices ? (
          <Skeleton />
        ) : paymentDuesInvoicesData.length ? null : (
          <NoData />
        )
      ) : isPendingRental ? (
        <Skeleton />
      ) : paymentDuesRentalData.length ? null : (
        <NoData />
      )}
    </div>
  );
};

const PaymentDuesPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <PaymentDuesContent />
    </Suspense>
  );
};

export default PaymentDuesPage;
