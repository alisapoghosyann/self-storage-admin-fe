import { twMerge } from 'tailwind-merge';
import { Text, TextStyle } from './text';

interface ILineText {
  label: string;
  className?: string;
}

const LineText: React.FC<ILineText> = ({ label, className }) => {
  return (
    <div className={twMerge('flex items-center gap-4', className)}>
      <div className="h-[1px] w-1/2 bg-gray-200"></div>
      <Text
        style={TextStyle.BodySmRegular}
        value={label}
        className="text-gray-500"
      />
      <div className="h-[1px] w-1/2 bg-gray-200"></div>
    </div>
  );
};

export default LineText;
