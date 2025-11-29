import SidebarLinks from './links';
import SideBarContent from '@/app/components/account/sidebar-content';
import CompanyLogo from '@/app/elements/logo';

const SideBar = () => {
  return (
    <div className="fixed h-screen w-[250px] border-r border-r-gray-100 bg-white shadow-bold">
      <CompanyLogo />
      <div className="flex h-[calc(100%-88px)] flex-col justify-between">
        <SidebarLinks />
        <SideBarContent />
      </div>
    </div>
  );
};

export default SideBar;
