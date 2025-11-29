import Drawner from '@/app/reusable/drawner/drawner';
import InviteUser from './invite-user';
import { useSearchParams } from 'next/navigation';
import { closeDrawner } from '@/helpers/empty-query';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import Delete from '@/app/reusable/delete-content';
import { toast } from 'react-toastify';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useUpdateUserStatus } from '@/api/users/update-status';
import { useDeleteUser } from '@/api/users/delete';
import NoPermissionModal from '../facilities/no-permission-modal';
import { PermissionEntry } from '@/types/permissions';

interface IUserProps extends DrawnersProps {
  permissionsList?: PermissionEntry[];
}
const UserDrawner = ({ modalState, toggleModal }: IUserProps) => {
  const searchParams = useSearchParams();
  const { mutateAsync, isPending: isDeletePending } = useDeleteUser();
  const queryClient = useQueryClient();
  const { mutateAsync: toggleUserStatus, isPending: isDeactivatePending } =
    useUpdateUserStatus();

  const userAction = async (isDelete: boolean) => {
    const id = searchParams.get('id');
    if (id && isDelete) {
      try {
        await mutateAsync(id);
        toggleModal('delete', false);
        queryClient.invalidateQueries(['users'] as InvalidateQueryFilters);
        toast.success('User deleted successfully');
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;
        toast.error(
          axiosError?.response?.data?.message ||
            axiosError.message ||
            'An unknown error occurred',
        );
      }
    }
  };

  const onClose = () => {
    toggleModal('view', false);
    toggleModal('create', false);
    toggleModal('edit', false);
    toggleModal('delete', false);
    closeDrawner({ searchParams });
  };

  const handleChangeUserStatus = async ({
    status,
    message,
  }: {
    status: 'active' | 'deactivated';
    message?: string;
  }) => {
    const id = searchParams.get('id');

    if (id) {
      try {
        await toggleUserStatus({ id, status });
        toast.success(message);
        toggleModal(status, false);
        queryClient.invalidateQueries(['users'] as InvalidateQueryFilters);
      } catch (error) {
        const axiosError = error as AxiosError<{ message: string }>;
        toast.error(axiosError.message || 'An unknown error occurred');
      }
    }
  };

  return (
    <>
      <Drawner
        value="Invite User"
        onClose={onClose}
        isOpen={modalState.create}
        classNameForChildren="mt-0"
        headerClassName="hidden"
      >
        <InviteUser
          onCloseModal={onClose}
          isEdit={false}
          popupTitle="Invite User"
        />
      </Drawner>

      <NoPermissionModal modalState={modalState} toggleModal={toggleModal} />

      <Drawner
        value="Edit User"
        onClose={onClose}
        type={'drawer'}
        isOpen={modalState.edit}
        classNameForChildren="mt-0"
        headerClassName="border-b hidden"
        classNameForTransitionChild="overflow-y-unset"
      >
        <InviteUser
          onCloseModal={onClose}
          isEdit={true}
          popupTitle="Edit User"
        />
      </Drawner>
      <Drawner
        value="User Profile"
        onClose={onClose}
        isOpen={modalState.view}
        classNameForChildren="mt-0"
        headerClassName="border-b hidden"
      >
        <InviteUser
          onCloseModal={onClose}
          isEdit={true}
          popupTitle="User Profile"
        />
      </Drawner>
      <Drawner
        type="modal"
        value="Delete User"
        onClose={onClose}
        isOpen={modalState.delete}
      >
        <Delete
          buttonText="Delete"
          isPending={isDeletePending}
          onClick={() => userAction(true)}
          onClose={onClose}
          alert="Are you certain you want to delete this user? Once deleted, all associated data will be permanently removed."
          canDelete={true}
        />
      </Drawner>
      <Drawner
        type="modal"
        value="Deactivate User"
        onClose={() => toggleModal('deactivated', false)}
        isOpen={modalState.deactivated}
      >
        <Delete
          buttonText="Deactivate"
          isPending={isDeactivatePending}
          onClick={() =>
            handleChangeUserStatus({
              status: 'deactivated',
              message: 'User has been deactivated successfully.',
            })
          }
          onClose={() => toggleModal('deactivated', false)}
          alert="Are you sure you want to proceed with deactivating this user? Once deactivated, they will no longer have access to the system. Their data will remain intact, but they will be unable to log in or use any features until activation."
        />
      </Drawner>
      <Drawner
        type="modal"
        value="Active User"
        onClose={() => toggleModal('active', false)}
        isOpen={modalState.active}
      >
        <Delete
          canDelete={true}
          buttonText="Active"
          isPending={isDeactivatePending}
          onClick={() =>
            handleChangeUserStatus({
              status: 'active',
              message: 'User has been activated successfully.',
            })
          }
          onClose={() => toggleModal('active', false)}
          alert="Are you sure you want to proceed with Activating this user?"
        />
      </Drawner>
    </>
  );
};

export default UserDrawner;
