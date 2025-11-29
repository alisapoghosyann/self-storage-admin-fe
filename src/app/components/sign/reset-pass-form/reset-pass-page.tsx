'use client';
import { Suspense, lazy } from 'react';
import Spinner from '@/app/reusable/spinner';
import { useHashValidation } from '@/api/auth/hash';
import { useRouter, useSearchParams } from 'next/navigation';

const ResetPassForm = lazy(
  () => import('@/app/components/sign/reset-pass-form'),
);

const SuspenseComponent = () => {
  const router = useRouter();
  const params = useSearchParams();
  const hash = params.get('resetHash') as string;
  const email = params.get('email') as string;

  const { isError, isPending } = useHashValidation(hash);

  if (isPending) {
    return <Spinner />;
  }

  if (isError) {
    router.replace(`/expired-link?email=${email}&type=password-reset`);
    return null;
  }

  return (
    <div className="flex flex-col gap-8 pt-20">
      <div className="flex flex-col gap-10 rounded-[16px] bg-white p-10 shadow-bold">
        <Suspense fallback={<Spinner />}>
          <ResetPassForm />
        </Suspense>
      </div>
    </div>
  );
};

const ResetPasswordPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <SuspenseComponent />
    </Suspense>
  );
};

export default ResetPasswordPage;
