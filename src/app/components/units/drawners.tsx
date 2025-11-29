import Drawner from '@/app/reusable/drawner/drawner';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import { DrawnersProps } from '@/types/data-types/unit-sizes';
import UnitForm from './form';
import DeleteUnit from './delete';
import FiltersForm from '@/app/reusable/filters';
import NoPermissionModal from '../facilities/no-permission-modal';
import { useGetFacilities } from '@/api/indexed-db/facilities';

const UnitDrawners = ({ modalState, toggleModal }: DrawnersProps) => {
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') ?? '';
  const { data } = useGetFacilities();

  const facility = data
    ?.filter((elem) => elem.name === tab)
    .map(({ id }) => String(id));
  const facilitites = data?.map((item) => String(item.id));
  const onClose = () => {
    toggleModal('create', false);
    closeDrawner({ searchParams });
    toggleModal('edit', false);
  };

  return (
    <>
      <Drawner
        type="drawer"
        value="Filters"
        onClose={() => toggleModal('filter', false)}
        isOpen={modalState.filter}
        className="!mt-0 flex min-w-[360px] max-w-[360px] flex-col justify-between"
        headerClassName="hidden"
        classNameForTransitionChild="p-0"
      >
        <FiltersForm
          titleClassName="bg-blue-sky-dark"
          titleTextClassName="text-white"
          onClose={() => toggleModal('filter', false)}
          selectedFacility={facility?.length ? facility : facilitites}
        />
      </Drawner>
      <Drawner
        type="drawer"
        value="Create Unit"
        onClose={onClose}
        isOpen={modalState.create}
        className="flex min-w-[477px] flex-col justify-between"
        headerClassName="hidden"
      >
        <UnitForm onClose={onClose} />
      </Drawner>

      <NoPermissionModal modalState={modalState} toggleModal={toggleModal} />

      <Drawner
        type="drawer"
        value="Edit Unit"
        onClose={onClose}
        isOpen={modalState.edit}
        className="flex min-w-[477px] flex-col justify-between"
        headerClassName="hidden"
      >
        <UnitForm onClose={onClose} isEdit={true} />
      </Drawner>

      <DeleteUnit modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default UnitDrawners;
