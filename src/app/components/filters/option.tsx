import TextField from '@/app/elements/input/input';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { Controller, useFormContext, FieldErrors } from 'react-hook-form';
import AddIcon from '@/assets/icons/plus.svg';
import DeleteIcon from '@/assets/icons/subtraction.svg';
import Button from '@/app/elements/button/button';

interface FormValues {
  options: string[];
  isRequired: boolean;
  allowMultipleChoice: boolean;
}

const OptionComponent = () => {
  const {
    control,
    watch,
    formState: { errors },
    setValue,
  } = useFormContext<FormValues>();

  const isRequired: boolean = watch('isRequired', false);
  const options: string[] = watch('options', []);
  const isMulti: boolean = watch('allowMultipleChoice', false);

  const handleAddField = (index: number) => {
    const newOptions = [...options];
    newOptions.splice(index + 1, 0, '');
    setValue('options', newOptions);
  };

  const handleDeleteField = (index: number) => {
    if (options.length > 1) {
      const newOptions = options.filter((_, i) => i !== index);
      setValue('options', newOptions);
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex items-center gap-1">
        <Text
          style={TextStyle.BodySmMedium}
          className="truncate text-gray-600"
          value="Options"
        />
        <span className="text-red-600">*</span>
      </div>
      <div className="flex w-full max-w-[550px] flex-col gap-2">
        {options.map((option: string, index: number) => {
          const fieldErrors = errors.options as
            | FieldErrors<FormValues>['options']
            | undefined;
          const errorMessage = fieldErrors?.[index]?.message as
            | string
            | undefined;

          return (
            <div key={index} className="flex items-start justify-between gap-2">
              <Controller
                name={`options.${index}`}
                control={control}
                defaultValue={option}
                render={({ field }) => (
                  <TextField
                    {...field}
                    placeholder="Option"
                    id={`options-${index}`}
                    isRequired
                    maxLength={50}
                    error={
                      errorMessage
                        ? errorMessage
                        : options.length === 1
                          ? isRequired
                            ? "Since you've set the filter as required, please create at least two options so users have something to choose from."
                            : isMulti
                              ? "Since you've set the filter as multiple, please create at least two options so users have something to choose from."
                              : ''
                          : ''
                    }
                    className="w-full"
                  />
                )}
              />
              <Button
                variant="ghost"
                className="mt-2 bg-inherit p-2 text-inherit hover:shadow-none focus-visible:border-0 focus-visible:outline-none active:border-0"
                onClick={() => handleAddField(index)}
                type="button"
              >
                <AddIcon className="hover:cursor-pointer" />
              </Button>
              <Button
                variant="ghost"
                disabled={options.length === 1}
                onClick={() => handleDeleteField(index)}
                className="mt-2 bg-inherit p-2 text-inherit hover:shadow-none focus-visible:border-0 focus-visible:outline-none active:border-0"
                type="button"
              >
                <DeleteIcon className="hover:cursor-pointer" />
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OptionComponent;
