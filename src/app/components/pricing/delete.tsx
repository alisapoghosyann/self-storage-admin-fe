import { useDeletePricingGroup } from '@/api/pricing-group/delete';
import Delete from '@/app/reusable/delete-content';
import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import { PermissionEntry } from '@/types/permissions';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';

interface IPricingGroupProps extends DrawnersProps {
  permissionsList?: PermissionEntry[];
}

const DeletePricingGroup = ({
  modalState,
  toggleModal,
}: IPricingGroupProps) => {
  const searchParams = useSearchParams();
  const { mutateAsync, isPending } = useDeletePricingGroup();
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    const id = searchParams.get('id');
    if (id) {
      try {
        await mutateAsync(id);
        toast.success('Pricing Group deleted successfully');
        toggleModal('delete', false);
        await queryClient.invalidateQueries([
          'pricing-groups',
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
      value="Delete Pricing Group"
      onClose={closeModal}
      isOpen={modalState.delete}
      classNameForChildren="mt-4"
    >
      <Delete
        isPending={isPending}
        onClick={handleDelete}
        onClose={closeModal}
        canDelete={true}
        alert="Are you sure you want to delete this pricing group?"
      />
    </Drawner>
  );
};

export default DeletePricingGroup;
