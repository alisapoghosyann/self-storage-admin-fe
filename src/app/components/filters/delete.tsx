import { useDeleteFilter } from '@/api/filters';
import Delete from '@/app/reusable/delete-content';
import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';

const DeleteFilter = ({ modalState, toggleModal }: DrawnersProps) => {
  const searchParams = useSearchParams();
  const { mutateAsync, isPending } = useDeleteFilter();
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    const id = searchParams.get('id');

    if (id) {
      try {
        await mutateAsync(id);
        toggleModal('delete', false);
        toast.success('Filter deleted successfully');
        await queryClient.invalidateQueries([
          'filters',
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

  const deleteMessage =
    'Are you certain you want to delete this filter? Once deleted, all associated data will be permanently removed.';

  return (
    <Drawner
      type="modal"
      value="Delete Filter"
      onClose={() => {
        toggleModal('delete', false);
        closeDrawner({ searchParams });
      }}
      isOpen={modalState.delete}
    >
      <Delete
        isPending={isPending}
        onClick={handleDelete}
        onClose={() => {
          toggleModal('delete', false);
          closeDrawner({ searchParams });
        }}
        alert={deleteMessage}
      />
    </Drawner>
  );
};

export default DeleteFilter;
