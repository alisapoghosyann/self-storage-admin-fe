import InsurancePolicyPage from '@/app/components/insurances-policy';
import Spinner from '@/app/reusable/spinner';
import { Suspense } from 'react';

const InsurancePolicy = async () => {
  return (
    <div className="mb-[32px] h-full min-h-[calc(100vh-210px)] rounded-3xl">
      <Suspense fallback={<Spinner />}>
        <InsurancePolicyPage />
      </Suspense>
    </div>
  );
};
export default InsurancePolicy;
