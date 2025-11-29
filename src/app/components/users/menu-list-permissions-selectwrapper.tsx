import React from 'react';
import CustomCheckbox from '@/app/reusable/checkbox/checkbox';
import { twMerge } from 'tailwind-merge';

interface IMenuListOfComponentsinSelectWrapper {
  isGroupSelected: (facility: string, category: string) => boolean;
  handleGroupChange: (
    facility: string,
    category: string,
    isChecked: boolean,
    facilityId: number,
  ) => void;
  isPermissionSelected: (facility: string, permission: string) => boolean;
  facilityName: string;
  handlePermissionChange: (
    facility: string,
    permission: { name: string; id: number },
    isChecked: boolean,
    facilityId: number,
  ) => void;
  permissions: {
    [key: string]: { name: string; id: number }[];
  };
  facilityId: number;
}

const MenuListOfComponentsinSelectWrapper: React.FC<
  IMenuListOfComponentsinSelectWrapper
> = ({
  isGroupSelected,
  handleGroupChange,
  isPermissionSelected,
  facilityName,
  handlePermissionChange,
  permissions,
  facilityId,
}) => {
  return (
    <div className="!mb-10 px-4 py-3">
      {Object.entries(permissions).map(([category, options], groupIndex) => (
        <div key={category} className="last:!pb-3">
          <div
            className={twMerge(
              'flex items-center gap-[10px]',
              groupIndex !== 0 && 'pt-[12.5px]',
            )}
          >
            <CustomCheckbox
              enabled={isGroupSelected(facilityName, category)}
              isSelectedNotAll={
                Array.isArray(options) &&
                options.some((option) =>
                  isPermissionSelected(facilityName, option.name),
                ) &&
                !isGroupSelected(facilityName, category)
              }
              onChange={(isChecked: boolean) => {
                handleGroupChange(
                  facilityName,
                  category,
                  isChecked,
                  facilityId,
                );
              }}
            />
            <span
              className="cursor-pointer"
              onClick={() => {
                const isGroupFullySelected = isGroupSelected(
                  facilityName,
                  category,
                );
                handleGroupChange(
                  facilityName,
                  category,
                  !isGroupFullySelected,
                  facilityId,
                );
              }}
            >
              {category}
            </span>
          </div>
          {Array.isArray(options) &&
            options.map((option) => (
              <div
                key={option.name}
                className="flex items-center gap-[10px] pl-2 pt-3"
              >
                <CustomCheckbox
                  enabled={isPermissionSelected(facilityName, option.name)}
                  onChange={(isChecked: boolean) =>
                    handlePermissionChange(
                      facilityName,
                      option,
                      isChecked,
                      facilityId,
                    )
                  }
                />
                <span
                  className="cursor-pointer"
                  onClick={() => {
                    const isChecked = isPermissionSelected(
                      facilityName,
                      option.name,
                    );
                    handlePermissionChange(
                      facilityName,
                      option,
                      !isChecked,
                      facilityId,
                    );
                  }}
                >
                  {option.name}
                </span>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default MenuListOfComponentsinSelectWrapper;
