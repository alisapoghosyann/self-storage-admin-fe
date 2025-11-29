import { twMerge } from 'tailwind-merge';
import Button from '../button/button';

interface IRadio {
  id: string;
  active: boolean;
  onClick: () => void;
}

const RadioButton = ({ id, active, onClick }: IRadio) => {
  return (
    <Button
      id={id}
      variant="ghost"
      type="button"
      className={twMerge(
        'flex size-5 items-center justify-center rounded-full border p-0',
        active && 'border-primary-600',
      )}
      onClick={onClick}
    >
      <span
        className={twMerge(
          'size-3.5 rounded-full',
          active ? 'bg-primary-600' : '',
        )}
      />
    </Button>
  );
};

export default RadioButton;
