import { Text, TextStyle } from '@/app/elements/typography/text';
import InviteUserAccordion from '@/app/reusable/accordion/invite-user-accordion';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { usePermissionsLazy } from '@/api/permissions/lazy';

interface PermissionItem {
  facility: string;
  permissions: { name: string; id: number }[];
}
interface IPermission {
  name: string;
  id: number;
}
interface IPermissionsData {
  [category: string]: IPermission[];
}

const LeftSideContentPermissionsForInviteUser = () => {
  const { watch } = useFormContext();
  const chosenPermissions = watch('chosenPermissions') || [];
  const chosenFacilities = watch('chosenFacilities') || [];

  const facilityPermissions = chosenFacilities.reduce(
    (
      acc: { [key: string]: { name: string; id: number }[] },
      facility: { id: number; name: string },
    ) => {
      const existing = chosenPermissions.find(
        (item: PermissionItem) => item.facility === facility.name,
      );
      acc[facility.name] = existing ? existing.permissions : [];
      return acc;
    },
    {},
  );

  const { data: permissionData } = usePermissionsLazy({
    pageSize: 1,
    search: '',
  });

  const permissions: IPermissionsData =
    permissionData?.pages.reduce((acc, page) => {
      if (
        page.data &&
        typeof page.data === 'object' &&
        !Array.isArray(page.data)
      ) {
        Object.entries(page.data).forEach(([category, perms]) => {
          if (!acc[category]) {
            acc[category] = [];
          }
          acc[category].push(...(perms as IPermission[]));
        });
      }
      return acc;
    }, {} as IPermissionsData) ?? {};

  const groupedPermissions = chosenPermissions.reduce(
    (
      acc: { [facilityName: string]: { [groupName: string]: string[] } },
      { facility, permissions: userPerms }: PermissionItem,
    ) => {
      if (!acc[facility]) {
        acc[facility] = {};
      }
      userPerms?.forEach(({ id, name }: IPermission) => {
        const groupEntry = Object.entries(permissions).find(([, perms]) =>
          perms.some((perm) => perm.id === id),
        );
        if (groupEntry) {
          const [groupName] = groupEntry;
          if (!acc[facility][groupName]) {
            acc[facility][groupName] = [];
          }
          acc[facility][groupName].push(name);
        }
      });
      return acc;
    },
    {},
  );

  const permissionNameWithoutGroupName = (
    perms: string[],
    groupName: string,
  ) => {
    return perms
      .map((permWithGroupName) => {
        if (permWithGroupName.includes(groupName)) {
          const permNameWithoutGroupName = permWithGroupName.replace(
            groupName,
            '',
          );
          return permNameWithoutGroupName;
        } else if (groupName == 'Pricing Group') {
          const permNameWithoutGroupName = permWithGroupName.replace(
            'Pricing',
            '',
          );
          return permNameWithoutGroupName;
        } else {
          return `${permWithGroupName}`;
        }
      })
      .join(', ');
  };

  return (
    <div className="flex max-h-[400px] flex-col gap-2 overflow-y-auto rounded-b-2xl bg-gray-50 pb-5">
      {Object.entries(facilityPermissions)?.map(([facilityName, _], index) => {
        const facilityGroupPermissions = groupedPermissions[facilityName] || {};
        return (
          <div key={index} className="flex flex-col gap-4 bg-gray-50 px-5">
            <InviteUserAccordion
              title={facilityName}
              showCheck={false}
              openToRight={true}
              classNameForButton="bg-white border-none"
            >
              {Object.entries(facilityGroupPermissions).length > 0 ? (
                <div className="flex max-w-[413px] flex-wrap gap-1 rounded-lg px-3 pb-5 pt-2">
                  {Object.entries(
                    facilityGroupPermissions as PermissionItem,
                  ).map(([groupName, permissions]) => (
                    <div key={groupName}>
                      <Text
                        style={TextStyle.BodyBaseLargeSemibold}
                        value={`${groupName}: `}
                        className="inline text-gray-900"
                      />
                      <Text
                        style={TextStyle.BodyBaseLargeMedium}
                        value={permissionNameWithoutGroupName(
                          permissions as string[],
                          groupName,
                        )}
                        className="inline text-gray-600"
                      />
                    </div>
                  ))}
                </div>
              ) : null}
            </InviteUserAccordion>
          </div>
        );
      })}
    </div>
  );
};

export default LeftSideContentPermissionsForInviteUser;
