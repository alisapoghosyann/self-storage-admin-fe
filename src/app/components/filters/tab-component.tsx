import { Controller, useFormContext } from 'react-hook-form';
import TabSwitcher from '@/app/reusable/toggle';
import { Text, TextStyle } from '@/app/elements/typography/text';

interface Field {
  name: string;
  value: unknown;
}

interface TabComponentProps {
  fields: [Field, Field];
  controllerName: string;
  labelName: string;
  isRequired?: boolean;
  trigger?: () => void;
}

const TabComponent = ({
  fields,
  controllerName,
  labelName,
  isRequired = false,
  trigger,
}: TabComponentProps) => {
  const { control, watch } = useFormContext();
  const value = watch(controllerName, fields[0].value);

  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-1">
        <Text
          style={TextStyle.BodySmMedium}
          value={labelName}
          className="text-gray-600"
        />
        {isRequired && <span className="text-red-600">*</span>}
      </label>
      <div className="h-14 w-full">
        <Controller
          name={controllerName}
          control={control}
          defaultValue={value}
          render={({ field }) => {
            return (
              <TabSwitcher
                tabs={[fields[0].name, fields[1].name]}
                period={
                  fields.find((f) => f?.value === value)?.name ||
                  fields[0]?.name
                }
                onClick={(selectedName) => {
                  const selectedField = fields.find(
                    (f) => f.name === selectedName,
                  );
                  if (selectedField) {
                    field.onChange(selectedField.value);
                    if (trigger) {
                      trigger();
                    }
                  }
                }}
              />
            );
          }}
        />
      </div>
    </div>
  );
};

export default TabComponent;
