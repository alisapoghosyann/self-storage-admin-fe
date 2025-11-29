import Dropdown from '@/app/reusable/popover/dropdown';
import { ModalKey } from '@/types/data-types/users';
import ActionIcon from '@/assets/icons/dots.svg';
import Cookies from 'js-cookie';

type UserActionsProps = {
  id: string;
  toggleModal: (key: ModalKey, value: boolean) => void;
  addParams: (id: string) => void;
  status: 'active' | 'deactivated';
  onEdit?: () => void;
  onDelete?: () => void;
};

const UserActions = ({
  id,
  toggleModal,
  addParams,
  status,
  onEdit,
  onDelete,
}: UserActionsProps) => {
  const isAdmin = Cookies.get('isAdmin') === 'true';
  const items = [
    {
      title: 'View',
      onClick: () => {
        toggleModal('view', true);
        addParams(id);
      },
    },
    {
      title: 'Edit',
      onClick: () => {
        if (onEdit) {
          onEdit();
        }
      },
    },
    {
      title: 'Delete',
      onClick: () => {
        if (onDelete) {
          onDelete();
        }
      },
    },
    ...(isAdmin
      ? [
          {
            title: status === 'active' ? 'Deactivate' : 'Activate',
            onClick: () => {
              toggleModal(status === 'active' ? 'deactivated' : 'active', true);
              addParams(id);
            },
          },
        ]
      : []),
  ];

  return (
    <Dropdown
      onClick={(title) => {
        const action = items.find((item) => item.title === title);
        action?.onClick();
      }}
      btnClassName="flex justify-end w-full"
      items={items}
      poper={
        <div className="justify-self-end rounded-xl p-2 hover:bg-primary-50">
          <ActionIcon />
        </div>
      }
    />
  );
};

export default UserActions;
