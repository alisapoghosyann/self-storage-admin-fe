import { useState } from 'react';
import NavBar from './navigation';
import Calls from './calls';
import Emails from './email';
import Timeline from './timeline';
import Chat from './chat';

const Minis = () => {
  const [active, setActive] = useState(1);

  const navList = [
    { id: 1, element: <Timeline label="Timeline" /> },
    { id: 2, element: <Emails label="Email" /> },
    { id: 3, element: <Chat label="Chat" /> },
    { id: 4, element: <Calls label="Calls" /> },
  ];

  return (
    <div className="flex h-[calc(100vh-48px)] gap-2.5">
      <div className="w-[380px] rounded-2xl bg-white p-5">
        {navList.find(({ id }) => id === active)?.element}
      </div>
      <NavBar
        navList={navList}
        active={active}
        onChange={(id) => setActive(id)}
      />
    </div>
  );
};

export default Minis;
