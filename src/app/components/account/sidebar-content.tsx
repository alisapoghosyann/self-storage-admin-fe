'use client';
import dynamic from 'next/dynamic';
const SideBarAccount = dynamic(
  () => import('@/app/components/account/sidebar-account'),
  {
    ssr: false,
  },
);
const SideBarContent = () => {
  return (
    <div className="justify-self-end rounded-xl">
      <div className="flex flex-col gap-4 p-6">
        <SideBarAccount />
      </div>
    </div>
  );
};

export default SideBarContent;
