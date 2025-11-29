'use client';

import TabSwitcher from '@/app/reusable/toggle';
import { ChangeBasedEnums } from '@/types/enums/enums';
import { useRouter, useSearchParams } from 'next/navigation';

const ChangeBased = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const based = params.get('based') || ChangeBasedEnums.RENTAL_BASED;

  const handleChangeBased = (based: string) => {
    params.set('based', based);
    router.push(`?${params.toString()}`);
  };

  return (
    <TabSwitcher
      tabs={[ChangeBasedEnums.RENTAL_BASED, ChangeBasedEnums.INVOICE_BASED]}
      period={based}
      onClick={handleChangeBased}
    ></TabSwitcher>
  );
};

export default ChangeBased;
