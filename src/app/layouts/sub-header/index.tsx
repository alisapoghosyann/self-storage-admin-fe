'use client';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';

const Tabs = dynamic(() => import('@/app/elements/tabs'), {
  ssr: false,
});

const TransactionsSubHeader = dynamic(
  () => import('@/app/layouts/sub-header/transaction-sub-header'),
  { ssr: false },
);

const SubHeader = () => {
  const pathname = usePathname();
  const hideSubHeaderPages = [
    '/facilities',
    '/permissions',
    '/profile',
    '/company-settings',
  ];
  const isSubHeaderHidden = hideSubHeaderPages.some((page) =>
    pathname.includes(page),
  );
  const showCustomSubHeader = ['/transactions', '/payment-dues'].some((page) =>
    pathname.includes(page),
  );

  return (
    <div className={isSubHeaderHidden ? 'hidden' : 'h-[65px]'}>
      <div className="fixed left-[250px] top-[87px] z-50 w-[calc(100%-250px)] border-l border-t border-primary-100 bg-white p-3 pr-8 shadow-soft">
        <div className="flex w-full">
          {!showCustomSubHeader ? <Tabs /> : <TransactionsSubHeader />}
        </div>
      </div>
    </div>
  );
};

export default SubHeader;
