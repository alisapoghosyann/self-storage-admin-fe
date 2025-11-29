import { useState } from 'react';
import Search from '@/app/elements/search/search';
import dynamic from 'next/dynamic';

const Tabs = dynamic(() => import('@/app/elements/tabs'), {
  ssr: false,
});
import { Text, TextStyle } from '@/app/elements/typography/text';
import Cookies from 'js-cookie';
import Spinner from '@/app/reusable/spinner';
import { useGetFacilities } from '@/api/indexed-db/facilities';

const Joyride = dynamic(() => import('react-joyride'), { ssr: false });

const UserPermissionsHeader = ({ isPending }: { isPending: boolean }) => {
  const [enabled, setEnabled] = useState(
    Cookies.get('hasSeenPermissionsGuide') ? false : true,
  );
  const { data: facilities } = useGetFacilities();

  const handleJoyrideCallback = ({ status }: { status: string }) => {
    if (['finished', 'skipped'].includes(status)) {
      setEnabled(false);
      Cookies.set('hasSeenPermissionsGuide', 'true', { expires: 365 });
    }
  };

  const steps = [
    {
      target: '#permissions-header',
      content: (
        <div className="relative text-center">
          <div className="mt-2">
            <Text
              style={TextStyle.BodySmMedium}
              value="You are going to start editing the permissions of the user in the"
              className="inline"
            />
            <Text
              style={TextStyle.BodySmBold}
              value=" current facility"
              className="ml-[2px] inline"
            />
          </div>
        </div>
      ),
      disableBeacon: true,
    },
  ];

  return (
    <>
      {!isPending && !!facilities?.length && (
        <Joyride
          steps={steps}
          run={enabled}
          continuous={false}
          showProgress={false}
          scrollToFirstStep={false}
          disableScrolling={true}
          styles={{
            options: {
              arrowColor: '#fff',
              backgroundColor: '#fff',
              overlayColor: '#00000033',
              zIndex: 1000,
              width: '280px',
            },
            buttonNext: {
              display: 'none',
            },
            buttonClose: {
              color: '#64748B',
            },
            spotlight: {
              borderRadius: '100%',
            },
            tooltip: {
              borderRadius: '8px',
              padding: 0,
            },
            tooltipContainer: {
              textAlign: 'left',
            },
            tooltipContent: {
              padding: '28px 34px 13px 34px',
            },
          }}
          callback={handleJoyrideCallback}
        />
      )}
      <div className="flex items-center justify-between border-b border-gray-100 pb-5">
        {isPending ? (
          <div className="px-4 py-2">
            <Spinner />
          </div>
        ) : (
          <Tabs className="w-full" />
        )}
        <div className="flex gap-4">
          <Search />
        </div>
      </div>
    </>
  );
};

export default UserPermissionsHeader;
