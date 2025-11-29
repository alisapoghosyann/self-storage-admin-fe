import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Drawner from '@/app/reusable/drawner/drawner';
import {
  ModalKey,
  ModalState,
  NoPermissionState,
} from '@/types/data-types/users';

interface NoPermissionModalProps {
  modalState: ModalState;
  toggleModal: (key: ModalKey, value: boolean | NoPermissionState) => void;
}

const NoPermissionModal = ({
  modalState,
  toggleModal,
}: NoPermissionModalProps) => {
  const modalContent =
    modalState.openedModal.type === 'full' ? (
      `You don’t have permission to ${modalState.openedModal.action?.toLocaleLowerCase()} this ${modalState.openedModal.title}.`
    ) : modalState.openedModal.type === 'inUse' ? (
      `You can’t ${modalState.openedModal.action} the ${modalState.openedModal.title}, because it is in use.`
    ) : (
      <>
        You can't {modalState.openedModal.action?.toLocaleLowerCase()} the{' '}
        {modalState.openedModal.title} because it is linked to other facilities
        that you don't have permission to manage.
        <br />
        <br />
        <span className="font-bold">Tip:</span> You can unlink the{' '}
        {modalState.openedModal.title} from the facility if needed.
      </>
    );

  const onClose = () => toggleModal('noPermission', false);
  return (
    <Drawner
      type="modal"
      value={`${modalState.openedModal.action} ${modalState.openedModal.title}`}
      onClose={onClose}
      isOpen={modalState.noPermission}
      className="!mt-0 flex w-[525px] flex-col justify-between pt-6"
      classNameForChildren="h-full w-[480px] mt-4"
    >
      <div>
        <Text
          className="text-gray-900"
          value={modalContent}
          style={TextStyle.BodyBaseLarge}
        />
        <div className="mt-4 flex items-center justify-end gap-4">
          <Button variant="secondary" className="h-12" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </Drawner>
  );
};

export default NoPermissionModal;
