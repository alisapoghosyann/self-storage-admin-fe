import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';

interface ITextTick {
  text: string;
  additionalClassName?: string;
}

const TextTick = ({ text, additionalClassName }: ITextTick) => {
  return (
    <div
      className={twMerge(
        'flex items-center gap-3 bg-white',
        additionalClassName,
      )}
    >
      <Text
        style={TextStyle.BodySmSemiBold}
        value={text}
        className="whitespace-nowrap text-gray-900"
      />
      <div className="h-[1px] w-full bg-gray-200"></div>
    </div>
  );
};

export default TextTick;
