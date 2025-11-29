import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { ReactNode } from 'react';

interface IDelete {
  alert?: string | ReactNode;
  canDelete?: boolean;
  buttonText?: string;
  onClose?: () => void;
  onClick?: () => void;
  isPending?: boolean;
}
const Delete = ({
  alert,
  canDelete = true,
  buttonText = 'Delete',
  onClose,
  onClick,
  isPending,
}: IDelete) => {
  return (
    <div className="mt-4 h-full w-[480px]">
      <div>
        <Text
          className="text-gray-900"
          value={alert || ''}
          style={TextStyle.BodyBaseLarge}
        />
      </div>
      <div className="mt-4 flex items-center justify-end gap-4">
        <Button variant="secondary" className="h-12" onClick={onClose}>
          Cancel
        </Button>
        {canDelete && (
          <Button
            onClick={onClick}
            variant={isPending ? 'loading' : 'tertiary'}
            disabled={isPending}
            className="flex h-12 min-w-[102px] items-center justify-center"
          >
            {buttonText}
          </Button>
        )}
      </div>
    </div>
  );
};

export default Delete;
