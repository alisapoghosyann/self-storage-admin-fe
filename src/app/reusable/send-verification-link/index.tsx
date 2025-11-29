import RadioButton from '@/app/elements/radio';
import Modal from '../modal';
import {
  Control,
  Controller,
  FieldValues,
  useFormContext,
} from 'react-hook-form';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import FlagIcon from '@/assets/icons/flag.svg';
import SelectWrapper from '@/app/elements/select/select';
import formatPhoneNumber from '@/helpers/format-phone-number';
import TextField from '@/app/elements/input/input';

const Radio = ({
  control,
  sendingType,
  value,
  label,
}: {
  control: Control<FieldValues, string>;
  sendingType: string;
  value: string;
  label: string;
}) => {
  return (
    <div className="flex w-1/2 items-center gap-3">
      <Controller
        name="sendingType"
        control={control}
        render={({ field }) => {
          return (
            <RadioButton
              id={value}
              onClick={() => field.onChange(value)}
              active={sendingType == value}
            />
          );
        }}
      />
      <label className="cursor-pointer" htmlFor={value}>
        <Text
          style={TextStyle.BodyBaseLargeMedium}
          value={label}
          className={twMerge(
            sendingType == value ? 'text-gray-900' : 'text-gray-400',
          )}
        />
      </label>
    </div>
  );
};

const SendVerificationLinkModal = ({
  onSubmit,
  onClose,
  title,
  subtitle,
  isOpen,
}: {
  onSubmit: () => void;
  onClose: () => void;
  title: string;
  subtitle: string;
  isOpen: boolean;
}) => {
  const { control, watch } = useFormContext();
  const values = watch();
  return (
    <Modal
      submit={onSubmit}
      title={title}
      subTitle={subtitle}
      isOpen={isOpen}
      close={onClose}
    >
      <div className="flex w-full justify-between py-7">
        <Radio
          control={control}
          sendingType={values.sendingType}
          value="email"
          label="Email Address"
        />
        <Radio
          control={control}
          sendingType={values.sendingType}
          value="phoneNumber"
          label="Text Message"
        />
      </div>
      {values.sendingType == 'email' ? (
        <Controller
          key={values.sendingType}
          name="verefyEmail"
          control={control}
          defaultValue={values.email}
          render={({ field }) => {
            return (
              <TextField
                {...field}
                id="verefyEmail"
                label="Email Address"
                placeholder="Email Address"
              />
            );
          }}
        />
      ) : (
        <Controller
          key={values.sendingType}
          name="verefyPhone"
          control={control}
          render={({ field }) => {
            return (
              <SelectWrapper
                {...field}
                closeMenuOnSelect={true}
                label="Phone Number"
                placeholder="Phone Number"
                inputValue={field.value}
                prefixIcon={<FlagIcon />}
                customHandleChange={(selected) => {
                  field.onChange(selected.value);
                }}
                customHandleInputChange={(value) => {
                  if (value) {
                    const formatted = formatPhoneNumber(value);
                    field.onChange(formatted);
                  }
                }}
              />
            );
          }}
        />
      )}
    </Modal>
  );
};

export default SendVerificationLinkModal;
