import CustomCheckbox from '@/app/reusable/checkbox/checkbox';
import { components, OptionProps } from 'react-select';
import { Text, TextStyle } from '../typography/text';

interface OptionType {
  value: number | string;
  label: string;
}

const Option = (props: OptionProps<OptionType>) => {
  return (
    <div>
      <components.Option {...props}>
        <div className="flex items-center gap-[10px]">
          <CustomCheckbox enabled={props.isSelected} onChange={() => null} />
          <Text style={TextStyle.BodySmMedium} value={props.label} />
        </div>
      </components.Option>
    </div>
  );
};

export default Option;
