import { FC } from 'react';
import Accordion from '@/app/reusable/accordion';
import { Text, TextStyle } from '@/app/elements/typography/text';

interface PermissionsListProps {
  permissions: Record<string, { name: string; id: number }[]>;
}

const PermissionsList: FC<PermissionsListProps> = ({ permissions }) => {
  return (
    <div className="mt-3 space-y-4">
      {Object.keys(permissions).map((category) => (
        <Accordion
          key={category}
          title={category}
          isLargeTitle={true}
          hoverArrowStyles="hover:bg-white"
          classNameForButton="bg-gray-50 py-2 rounded-b-none items-center"
        >
          <div>
            <div className="flex h-16 items-center justify-between border-b border-gray-100 pl-6">
              <Text
                style={TextStyle.BodyBaseLargeSemibold}
                className="text-gray-900"
                value="Permission name"
              />
            </div>
            {permissions[category].map((permission, idx) => (
              <div
                key={idx}
                className="flex h-16 items-center justify-between border-b border-gray-100 px-8 last:border-0"
              >
                <Text
                  style={TextStyle.BodyBaseLargeMedium}
                  className="text-gray-500"
                  value={permission.name}
                />
              </div>
            ))}
          </div>
        </Accordion>
      ))}
    </div>
  );
};

export default PermissionsList;
