import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import CopyIcon from '@/assets/icons/copy.svg';
import Tooltip from '../tooltip/tooltip';

interface ILinkInput {
  id: string;
  onClick: () => void;
  label?: string;
  labelClassName?: string;
  isRequired?: boolean;
  link: string;
}

const LinkInput = ({
  id,
  onClick,
  label,
  labelClassName,
  isRequired,
  link,
}: ILinkInput) => {
  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label htmlFor={id} className="flex items-center gap-1">
          <Text
            style={TextStyle.BodySmMedium}
            value={label}
            className={twMerge('text-gray-600', labelClassName)}
          />
          {isRequired ? <span className="text-red-600">*</span> : null}
        </label>
      )}
      <div className="flex max-h-14 justify-between gap-4">
        <div className="flex w-[calc(100%-102px)] justify-between rounded-xl border bg-white p-4">
          <Text
            style={TextStyle.BodyBaseLargeMedium}
            value={link}
            className="w-[300px] truncate text-primary-600"
          />
          <Tooltip
            message="Copy link"
            tooltipClassName="w-[83px] p-3"
            textClassName="text-xs/[20px] font-medium"
          >
            <button
              onClick={async () => await navigator.clipboard.writeText(link)}
              type="button"
              className="pl-2"
            >
              <CopyIcon />
            </button>
          </Tooltip>
        </div>
        <Button
          type="button"
          variant="light"
          className="min-w-[86px]"
          onClick={onClick}
        >
          Send
        </Button>
      </div>
    </div>
  );
};

export default LinkInput;
