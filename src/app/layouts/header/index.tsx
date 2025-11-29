import Account from '@/app/components/account';
import Breadcrumbs from '@/app/components/breadcrumbs';

const Header = () => {
  return (
    <nav className="fixed z-50 ml-[250px] w-[calc(100vw-250px)] bg-white shadow-blur">
      <div className="flex h-[88px] items-center justify-between border-l border-l-gray-100 px-8 py-[17px]">
        <Breadcrumbs />
        <Account />
      </div>
    </nav>
  );
};

export default Header;
