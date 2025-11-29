import FileIcon from '@/assets/icons/file.svg';
import { Text, TextStyle } from '../typography/text';
import Spinner from '@/app/reusable/spinner';
import CheckIcon from '@/assets/icons/check-green.svg';
import CloseIcon from '@/assets/icons/close.svg';
import { useEffect, useState } from 'react';
import { twMerge } from 'tailwind-merge';

interface IDocument {
  id: number;
  fileName: string;
  documentSize: number;
  idx: number;
  onRemove: (id: number, idx: number) => void;
}

const FileBox = ({ id, fileName, documentSize, idx, onRemove }: IDocument) => {
  const [icon, setIcon] = useState(<CheckIcon />);

  useEffect(() => {
    if (!!id) {
      const timer = setTimeout(
        () =>
          setIcon(
            <CloseIcon
              className="cursor-pointer"
              onClick={() => onRemove(id, idx)}
            />,
          ),
        3000,
      );
      return () => clearTimeout(timer);
    }
  }, [id]);

  return (
    <div
      className={twMerge(
        'flex items-center justify-between rounded-xl border bg-white px-4 py-3',
        !!id ? 'border-gray-200' : 'border-primary-400',
      )}
    >
      <div className="flex items-center gap-[18px]">
        <FileIcon />
        <div className="flex flex-col">
          <Text
            style={TextStyle.BodyBaseLargeSemibold}
            value={fileName}
            className="w-72 truncate text-gray-900"
          />
          <Text
            style={TextStyle.BodySmMedium}
            value={`${documentSize} MB`}
            className="text-gray-500"
          />
        </div>
      </div>
      {!!id ? icon : <Spinner />}
    </div>
  );
};

export default FileBox;
