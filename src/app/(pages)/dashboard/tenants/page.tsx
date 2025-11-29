import TenantsPage from '@/app/components/tenants';
import Spinner from '@/app/reusable/spinner';
import { Suspense } from 'react';

const Tenants = () => {
  return (
    <div className="mb-[32px] h-full min-h-[calc(100vh-210px)] rounded-3xl bg-white p-6 shadow-gray">
      <Suspense fallback={<Spinner />}>
        <TenantsPage />
      </Suspense>
    </div>
  );
};

export default Tenants;
