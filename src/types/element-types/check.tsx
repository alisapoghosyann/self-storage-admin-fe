import { CheckboxProps } from '@headlessui/react';

export interface ICheck extends Omit<CheckboxProps<'input'>, 'onChange'> {
  enabled: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
  isSelectedNotAll?: boolean;
}
