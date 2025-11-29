import { useDeleteUnit } from '@/api/units/delete';
import Delete from '@/app/reusable/delete-content';
import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import { PermissionEntry } from '@/types/permissions';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';

interface IUnitProps extends DrawnersProps {
  permissionsList?: PermissionEntry[];
}

const DeleteFeature = ({ modalState, toggleModal }: IUnitProps) => {
  const searchParams = useSearchParams();
  const { mutateAsync, isPending } = useDeleteUnit();
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    const id = searchParams.get('id');
    if (id) {
      try {
        await mutateAsync(id);
        toast.success('Unit deleted successfully');
        toggleModal('delete', false);
        await queryClient.invalidateQueries([
          'units',
        ] as InvalidateQueryFilters);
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

  const closeModal = () => {
    toggleModal('delete', false);
    closeDrawner({ searchParams });
  };

  return (
    <Drawner
      type="modal"
      value="Delete Unit"
      onClose={closeModal}
      isOpen={modalState.delete}
      classNameForChildren="mt-4"
    >
      <Delete
        isPending={isPending}
        onClick={handleDelete}
        onClose={closeModal}
        canDelete={true}
        alert="Are you sure you want to delete this unit?"
      />
    </Drawner>
  );
};

export default DeleteFeature;
