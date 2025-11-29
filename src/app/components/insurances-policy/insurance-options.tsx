import { Text, TextStyle } from '@/app/elements/typography/text';
import CustomCheckbox from '@/app/reusable/checkbox/checkbox';

const InsuranceOptions = ({
  title,
  text,
  value,
  onChange,
}: {
  title: string;
  text: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) => (
  <div className="flex w-full gap-4 rounded-xl bg-white px-4 py-[17px]">
    <CustomCheckbox
      className="size-6 min-w-6"
      enabled={value}
      onChange={() => onChange(value)}
    />
    <label
      onClick={() => onChange(value)}
      className="flex cursor-pointer flex-col"
    >
      <Text
        style={TextStyle.BodyBaseLargeSemibold}
        value={title}
        className="text-gray-900"
      />
      <Text
        style={TextStyle.BodySmRegular}
        value={text}
        className="text-gray-500"
      />
    </label>
  </div>
);

export default InsuranceOptions;
