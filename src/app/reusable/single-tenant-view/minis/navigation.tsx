import TimelineIcon from '@/assets/icons/timeline.svg';
import CallIcon from '@/assets/icons/phone.svg';
import ChatIcon from '@/assets/icons/chat.svg';
import EmailIcon from '@/assets/icons/mail.svg';
import TimelineActiveIcon from '@/assets/icons/timeline-active.svg';
import CallActiveIcon from '@/assets/icons/phone-active.svg';
import ChatActiveIcon from '@/assets/icons/chat-active.svg';
import EmailActiveIcon from '@/assets/icons/mail-active.svg';

const NavBar = ({
  navList,
  onChange,
  active,
}: {
  navList: { id: number }[];
  onChange: (id: number) => void;
  active: number;
}) => {
  const navIconList = {
    1: {
      icon: <TimelineIcon />,
      activeIcon: <TimelineActiveIcon />,
    },
    2: {
      icon: <EmailIcon />,
      activeIcon: <EmailActiveIcon />,
    },
    3: {
      icon: <ChatIcon />,
      activeIcon: <ChatActiveIcon />,
    },
    4: {
      icon: <CallIcon />,
      activeIcon: <CallActiveIcon />,
    },
  };

  return (
    <div className="flex h-[206px] flex-col justify-between rounded-2xl bg-white px-2.5 py-4">
      {navList.map(({ id }) => (
        <div
          key={id}
          onClick={() => onChange(id)}
          className="flex size-10 cursor-pointer items-center justify-center"
        >
          {active === id
            ? navIconList[id as keyof typeof navIconList].activeIcon
            : navIconList[id as keyof typeof navIconList].icon}
        </div>
      ))}
    </div>
  );
};

export default NavBar;
