import Drawner from '@/app/reusable/drawner/drawner';
import WebsiteForm from './form';
import { closeDrawner } from '@/helpers/empty-query';
import { useSearchParams } from 'next/navigation';
import { WebsiteModalProps } from '@/types/data-types/website';
import DeleteWebsite from './delete';

const WebsiteDrawners = ({ modalState, toggleModal }: WebsiteModalProps) => {
  const searchParams = useSearchParams();

  const onClose = () => {
    toggleModal('create', false);
    closeDrawner({ searchParams });
    toggleModal('edit', false);
  };

  return (
    <>
      <Drawner
        type="drawer"
        value="Create Website"
        onClose={() => toggleModal('create', false)}
        isOpen={modalState.create}
        className="flex w-[477px] flex-col justify-between"
      >
        <WebsiteForm onClose={onClose} isEdit={false} />
      </Drawner>
      <Drawner
        type="drawer"
        value="Edit Website"
        onClose={onClose}
        isOpen={modalState.edit}
        className="flex w-[477px] flex-col justify-between"
      >
        <WebsiteForm onClose={onClose} isEdit={true} />
      </Drawner>
      <DeleteWebsite modalState={modalState} toggleModal={toggleModal} />
    </>
  );
};

export default WebsiteDrawners;
