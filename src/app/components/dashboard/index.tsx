'use client';
import { Suspense } from 'react';
import ComingSoonPage from '@/app/reusable/coming-soon';
import { deleteParams } from '@/helpers/add-id-params';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import Spinner from '@/app/reusable/spinner';
import { useWebSocketInitializer } from '@/hooks/useWebsocket';

const DashboardPage = () => {
  const searchParams = useSearchParams();
  const permissionError = searchParams.get('toast');
  const hasToastBeenShown = useRef(false);
  useWebSocketInitializer();

  useEffect(() => {
    if (permissionError && !hasToastBeenShown.current) {
      toast.error('Insufficient Permission');
      deleteParams();
      hasToastBeenShown.current = true;
    }
  }, [permissionError]);

  return <ComingSoonPage />;
};

export default function PageWrapper() {
  return (
    <Suspense fallback={<Spinner />}>
      <DashboardPage />
    </Suspense>
  );
}
