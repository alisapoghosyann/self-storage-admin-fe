import SelectWrapper from '@/app/elements/select/select';
import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { MultiValue } from 'react-select';
import MenuListOfComponentsinSelectWrapper from './menu-list-permissions-selectwrapper';
import { usePermissionsLazy } from '@/api/permissions/lazy';
import Spinner from '@/app/reusable/spinner';

interface IPermission {
  name: string;
  id: number;
}

interface IPermissionItem {
  facility: string;
  permissions: IPermission[];
}

interface IPermissionsData {
  [category: string]: IPermission[];
}

const UserPermissionsContent = () => {
  const { watch, setValue, trigger } = useFormContext();

  const { control } = useFormContext();
  const chosenFacilities = watch('chosenFacilities') || [];
  const chosenPermissions: IPermissionItem[] = watch('chosenPermissions') || [];

  const [activeMultiSelectDropdownIndex, setActiveMultiSelectDropdownIndex] =
    useState<number | null>(null);

  const {
    data: permissionData,
    isLoading,
    fetchNextPage,
  } = usePermissionsLazy({
    pageSize: 1,
    search: '',
  });
  if (isLoading)
    return (
      <div>
        <Spinner />
      </div>
    );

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

  const facilityPermissions: Record<string, IPermission[]> =
    chosenFacilities.reduce(
      (
        acc: { [key: string]: { name: string; id: number }[] },
        facility: { id: number; name: string },
      ) => {
        const existing = chosenPermissions.find(
          (item) => item.facility === facility.name,
        );
        acc[facility.name] = existing ? existing.permissions : [];
        return acc;
      },
      {} as Record<string, IPermission[]>,
    );

  const isPermissionSelected = (
    facilityName: string,
    permissionName: string,
  ) => {
    return (
      chosenPermissions
        .find((facility) => facility.facility === facilityName)
        ?.permissions.some((perm) => perm.name === permissionName) || false
    );
  };

  const updateChosenPermissions = (updatedPermissions: {
    [key: string]: { name: string; id: number }[];
  }) => {
    const updatedChosenPermissions = Object.entries(updatedPermissions).map(
      ([facility, permissions]) => ({
        facility,
        permissions,
      }),
    );

    setValue('chosenPermissions', updatedChosenPermissions);
  };

  const handlePermissionChange = (
    facilityName: string,
    permission: { name: string; id: number },
    isChecked: boolean,
    facilityId: number,
  ) => {
    const updatedPermissions = {
      ...facilityPermissions,
      [facilityName]: isChecked
        ? [...facilityPermissions[facilityName], { ...permission, facilityId }]
        : facilityPermissions[facilityName].filter(
            (perm) => perm.id !== permission.id,
          ),
    };

    updateChosenPermissions(updatedPermissions);
  };

  const handleGroupChange = (
    facility: string,
    category: string,
    isChecked: boolean,
    facilityId: number,
  ) => {
    const categoryPermissions = permissions?.[category] ?? [];

    const updatedPermissions = {
      ...facilityPermissions,
      [facility]: isChecked
        ? [
            ...new Set([
              ...facilityPermissions[facility],
              ...categoryPermissions.map((opt) => ({
                name: opt.name,
                id: opt.id,
                facilityId,
              })),
            ]),
          ]
        : facilityPermissions[facility].filter(
            (perm: { name: string; id: number }) =>
              !categoryPermissions.map((opt) => opt.id).includes(perm.id),
          ),
    };

    updateChosenPermissions(updatedPermissions);
  };

  const isGroupSelected = (facility: string, category: string) =>
    (Array.isArray(permissions[category]) ? permissions[category] : []).every(
      (option) => isPermissionSelected(facility, option.name),
    );
  const options =
    Object.entries(permissions)?.flatMap(([_, permissions]) =>
      Array.isArray(permissions)
        ? permissions.map((perm) => ({
            value: perm.name,
            label: perm.name,
          }))
        : [],
    ) || [];

  return (
    <div className="flex flex-col gap-4">
      {chosenFacilities.map(
        (facility: { id: number; name: string }, index: number) => (
          <div key={facility.name} className="flex flex-col gap-2">
            <Controller
              name={`chosenPermissions[${index}].permissions`}
              control={control}
              render={({ field, fieldState: { error } }) => {
                return (
                  <SelectWrapper
                    {...field}
                    onBlur={() => trigger('chosenPermissions')}
                    options={options}
                    isMulti
                    value={
                      facilityPermissions[facility.name]?.map((perm) => ({
                        value: perm?.name,
                        label: perm?.name,
                      })) || []
                    }
                    onChange={(newValue) => {
                      const selectedValues: { name: string; id: number }[] = (
                        newValue as MultiValue<{ value: string; label: string }>
                      ).map((option) => ({
                        name: option.value,
                        id:
                          Object.values(permissions)
                            .flat()
                            .find((opt) => opt.name === option.value)?.id || 0,
                      }));

                      const updatedPermissions = {
                        ...facilityPermissions,
                        [facility.name]: selectedValues,
                      };
                      updateChosenPermissions(updatedPermissions);
                    }}
                    label={`${facility.name} Permissions`}
                    labelClassName="mb-2 text-gray-600"
                    isRequired
                    error={error?.message}
                    classNameForMultiValue="m-0 mr-1"
                    hasMore={true}
                    loadMore={fetchNextPage}
                    controlClassname="bg-white"
                    classNameForValueContainer="max-w-[373px] max-h-[90px] flex items-center flex-wrap  !overflow-y-auto"
                    classNameForMenu="max-h-[calc(100vh-350px)] overflow-y-auto"
                    isClearable={false}
                    isOpen={activeMultiSelectDropdownIndex === index}
                    onMenuOpen={() => setActiveMultiSelectDropdownIndex(index)}
                    onMenuClose={() => setActiveMultiSelectDropdownIndex(null)}
                    components={{
                      MenuList: () => (
                        <MenuListOfComponentsinSelectWrapper
                          isGroupSelected={isGroupSelected}
                          handleGroupChange={handleGroupChange}
                          isPermissionSelected={isPermissionSelected}
                          facilityName={facility.name}
                          handlePermissionChange={handlePermissionChange}
                          permissions={permissions}
                          facilityId={facility.id}
                        />
                      ),
                    }}
                  />
                );
              }}
            />
          </div>
        ),
      )}
    </div>
  );
};

export default UserPermissionsContent;
