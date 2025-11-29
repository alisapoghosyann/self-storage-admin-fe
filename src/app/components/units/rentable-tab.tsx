import { Controller, useFormContext } from 'react-hook-form';
import TabSwitcher from '@/app/reusable/toggle';
import { Text, TextStyle } from '@/app/elements/typography/text';

const RentableTab = () => {
  const { control } = useFormContext();
  return (
    <div className="flex flex-col gap-1">
      <label className={'flex items-center gap-1'}>
        <Text
          style={TextStyle.BodySmMedium}
          value="Rentable"
          className="text-gray-600"
        />
        <span className="text-red-600">*</span>
      </label>
      <div className="h-14 w-full">
        <Controller
          name="rentable"
          control={control}
          defaultValue={true}
          render={({ field }) => (
            <TabSwitcher
              tabs={['Yes', 'No']}
              period={field.value ? 'Yes' : 'No'}
              onClick={(value) => field.onChange(value === 'Yes')}
            />
          )}
        />
      </div>
    </div>
  );
};

export default RentableTab;
