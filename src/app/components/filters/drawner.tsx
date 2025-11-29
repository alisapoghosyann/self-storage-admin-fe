import Drawner from '@/app/reusable/drawner/drawner';
import { useSearchParams } from 'next/navigation';
import { closeDrawner } from '@/helpers/empty-query';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import DeleteFilter from './delete';
import FilterForm from './form';

const FilterDrawner = ({ modalState, toggleModal }: DrawnersProps) => {
  const searchParams = useSearchParams();
  const onClose = () => {
    toggleModal('create', false);
    closeDrawner({ searchParams });
    toggleModal('edit', false);
  };

  return (
    <>
      <Drawner
        value="Create Filter"
        className="!mt-0 flex w-[477px] flex-col justify-between"
        onClose={onClose}
        isOpen={modalState.create}
      >
        <FilterForm onClose={onClose} isCreate={true} />
      </Drawner>
      <Drawner
        value="Edit Filter"
        className="!mt-0 flex w-[477px] flex-col justify-between"
        onClose={onClose}
        isOpen={modalState.edit}
      >
        <FilterForm onClose={onClose} isEdit={true} />
      </Drawner>
      <DeleteFilter modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default FilterDrawner;
