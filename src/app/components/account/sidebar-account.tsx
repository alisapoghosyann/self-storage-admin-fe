import { Text, TextStyle } from '@/app/elements/typography/text';
import { useRouter } from 'next/navigation';
import avatar from '@/assets/images/avatar.png';
import ChevronRight from '@/assets/icons/chevron-right.svg';
import Image from 'next/image';
import Dropdown from '@/app/reusable/popover/dropdown';
import LogoutIcon from '@/assets/icons/logout.svg';
import { useLogout } from '@/api/auth/logout';
import { useGetUsers } from '@/api/users/get-user';
import Spinner from '@/app/reusable/spinner';
import dynamic from 'next/dynamic';
import Cookies from 'js-cookie';
import { useWebSocketStore } from '@/store/zustand/websocket';
import { useClearFacilities } from '@/api/indexed-db/facilities';

const FacilityDrawer = dynamic(() => import('./facility/facility-drawner'), {
  ssr: false,
});

const SideBarAccount = () => {
  const { mutateAsync: logout } = useLogout();
  const { mutateAsync: clearFacilities } = useClearFacilities();
  const { disconnect } = useWebSocketStore();
  const router = useRouter();
  const cachedUserData = Cookies.get('userData');
  const initialUserData = cachedUserData ? JSON.parse(cachedUserData) : null;

  const { data, isFetching: isPending } = useGetUsers({
    self: true,
    enable: initialUserData ? false : true,
  });

  const dropdownOptions = [
    {
      title: 'Log Out',
      Icon: LogoutIcon,
      onClick: async () => {
        await logout(undefined);
        clearFacilities();
        disconnect();
        router.push('/login');
      },
    },
  ];

  const onClick = (title: string) => {
    const selectedItem = dropdownOptions.find(
      (option) => option.title === title,
    );
    if (selectedItem && selectedItem.onClick) {
      selectedItem.onClick();
    }
  };
  const userData = initialUserData ?? data;
  const userName = userData
    ? `${userData?.firstName || ''} ${userData?.lastName ? userData.lastName[0] + '.' : ''}`
    : 'Not Set';

  return (
    <>
      <FacilityDrawer />
      <Dropdown
        position="top"
        onClick={onClick}
        items={dropdownOptions}
        itemClassName="-translate-y-2"
        poper={
          <div className="flex items-center gap-3 transition-opacity duration-500 ease-in-out">
            <div className="flex w-max items-center gap-2 rounded-[12px] border border-gray-100 p-3">
              {isPending ? (
                <div className="flex h-[68px] w-[176px] items-center justify-center">
                  <Spinner />
                </div>
              ) : (
                <div className="flex min-w-[176px] items-center gap-2">
                  <Image
                    src={userData?.profilePicture || avatar}
                    alt="avatar"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div className="flex items-center gap-[2px]">
                    <div className="flex max-w-[109px] flex-col">
                      <Text
                        style={TextStyle.BodySmSemiBold}
                        value={userName}
                        className="line-clamp-1 block text-ellipsis text-left text-gray-900"
                      />
                      <Text
                        style={TextStyle.BodySmallRegular}
                        value={userData?.email || ''}
                        className="line-clamp-1 block text-ellipsis text-left text-gray-500"
                      />
                    </div>
                    <ChevronRight />
                  </div>
                </div>
              )}
            </div>
          </div>
        }
      />
    </>
  );
};

export default SideBarAccount;
