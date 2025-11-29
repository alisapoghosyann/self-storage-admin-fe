import { useDeleteFacility } from '@/api/facilities/delete';
import { getFacilities } from '@/api/facilities/lazy';
import { useSaveAllFacilitiesToDB } from '@/api/indexed-db/facilities';
import Delete from '@/app/reusable/delete-content';
import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useSearchParams } from 'next/navigation';
import { toast } from 'react-toastify';

const DeleteFacility = ({ modalState, toggleModal }: DrawnersProps) => {
  const searchParams = useSearchParams();
  const { mutateAsync: deleteFacility, isPending } = useDeleteFacility();
  const queryClient = useQueryClient();
  const { mutateAsync: saveAllFacilitiesToDB } = useSaveAllFacilitiesToDB();

  const handleDelete = async () => {
    const facilityId = searchParams.get('facilityId');
    if (facilityId) {
      try {
        await deleteFacility(facilityId);
        toast.success('Facility deleted successfully');
        toggleModal('delete', false);
        await queryClient.invalidateQueries([
          'facilities',
        ] as InvalidateQueryFilters);
        const data = await getFacilities({ IsAllData: false });
        await saveAllFacilitiesToDB(data?.data || []);
        await queryClient.invalidateQueries([
          'allFacilities',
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
      value="Delete Facility"
      onClose={() => {
        toggleModal('delete', false);
        closeDrawner({ searchParams, param: 'facilityId' });
      }}
      isOpen={modalState.delete}
    >
      <Delete
        isPending={isPending}
        onClick={handleDelete}
        onClose={() => {
          toggleModal('delete', false);
          closeDrawner({ searchParams, param: 'facilityId' });
        }}
        alert="Are you certain you want to delete this facility? Once deleted, all associated data will be permanently removed, and this action cannot be undone."
      />
    </Drawner>
  );
};

export default DeleteFacility;
