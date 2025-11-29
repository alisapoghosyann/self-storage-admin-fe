'use client';
import { lazy, Suspense, useEffect } from 'react';
import { useHashValidation } from '@/api/auth/hash';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Spinner from '@/app/reusable/spinner';
import LockIcon from '@/assets/icons/lock-blue.svg';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLogout } from '@/api/auth/logout';

const CreateForm = lazy(() => import('@/app/components/sign/create'));

const SuspenseComponent = () => {
  const router = useRouter();
  const params = useSearchParams();
  const hash = params.get('hash') as string;
  const email = params.get('email');
  const { isError, isPending } = useHashValidation(hash);
  const { mutateAsync: logout } = useLogout();

  useEffect(() => {
    if (!hash && !email) {
      logout(undefined);
    }
  }, []);

  if (isPending) {
    return <Spinner />;
  }

  if (isError) {
    router.replace('/expired-link?email=' + email + '&type=account-creation');
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="mb-5 flex size-[75px] items-center justify-center rounded-xl bg-white shadow-bold">
          <LockIcon />
        </div>
        <Text
          style={TextStyle.Header3}
          className="text-gray-900"
          value="Create Account"
        />
      </div>
      <Suspense fallback={<Spinner />}>
        <CreateForm />
      </Suspense>
    </div>
  );
};

const CreatePage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <SuspenseComponent />
    </Suspense>
  );
};

export default CreatePage;
