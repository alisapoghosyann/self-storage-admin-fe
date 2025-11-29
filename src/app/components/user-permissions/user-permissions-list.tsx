import { FC } from 'react';
import Accordion from '@/app/reusable/accordion';
import { Text, TextStyle } from '@/app/elements/typography/text';
import CustomCheckbox from '@/app/reusable/checkbox/checkbox';
import { PermissionCategory } from '@/types/data-types/permissions';

interface UserPermissionsListProps {
  permissions: PermissionCategory[];
  handlePermissionChange: (permissionId: number) => void;
  handleCategoryChange: (categoryId: number, isSelected: boolean) => void;
  selectedPermissions: { [key: number]: boolean };
}

const UserPermissionsList: FC<UserPermissionsListProps> = ({
  permissions,
  selectedPermissions,
  handlePermissionChange,
  handleCategoryChange,
}) => {
  return (
    <div className="mt-3 space-y-4" id="permissions-list">
      {permissions.map((category) => {
        const isCategorySelected = category.permissions.every(
          (perm) =>
            selectedPermissions[perm.id] === true || perm.isSet === true,
        );

        const isCategoryPartiallySelected =
          !isCategorySelected &&
          category.permissions.some(
            (perm) =>
              selectedPermissions[perm.id] === true || perm.isSet === true,
          );

        return (
          <Accordion
            key={category.category_id}
            title={
              <div className="flex items-center space-x-4">
                <CustomCheckbox
                  id={`category-${category.category_id}`}
                  enabled={isCategorySelected}
                  isSelectedNotAll={isCategoryPartiallySelected}
                  onChange={() =>
                    handleCategoryChange(
                      category.category_id,
                      !isCategorySelected,
                    )
                  }
                />
                <Text
                  style={TextStyle.BodyBaseLargeSemibold}
                  className="text-gray-900"
                  value={category.category_name}
                />
              </div>
            }
          >
            <div>
              {category.permissions.map((permission) => {
                const isPermissionSelected =
                  selectedPermissions[permission.id] || permission.isSet;

                return (
                  <div
                    key={permission.id}
                    className="flex items-center justify-between border-b border-gray-100 p-6 py-9 last:border-0"
                  >
                    <div className="flex items-center space-x-4">
                      <CustomCheckbox
                        id={`permission-${permission.id}`}
                        enabled={isPermissionSelected}
                        onChange={() => handlePermissionChange(permission.id)}
                      />
                      <label
                        htmlFor={`permission-${permission.id}`}
                        onClick={() => handlePermissionChange(permission.id)}
                        className="cursor-pointer"
                      >
                        <Text
                          style={TextStyle.BodyBaseLargeSemibold}
                          className="text-gray-900"
                          value={permission.name}
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </Accordion>
        );
      })}
    </div>
  );
};

export default UserPermissionsList;
