import { useDeleteWebsite } from '@/api/website/delete';
import Delete from '@/app/reusable/delete-content';
import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { WebsiteModalProps } from '@/types/data-types/website';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';

const DeleteWebsite = ({ modalState, toggleModal }: WebsiteModalProps) => {
  const searchParams = useSearchParams();
  const { mutateAsync, isPending } = useDeleteWebsite();
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    const id = searchParams.get('id');
    if (id) {
      try {
        await mutateAsync(id);
        toggleModal('delete', false);
        toast.success('Website deleted successfully');
        await queryClient.invalidateQueries([
          'websites',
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

  return (
    <Drawner
      type="modal"
      value="Delete Website"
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
        canDelete={true}
        alert="Are you certain you want to delete this website? Once deleted, all associated data will be permanently removed."
      />
    </Drawner>
  );
};

export default DeleteWebsite;
