import { ICheck } from '@/types/element-types/check';
import { Switch } from '@headlessui/react';

const Toggle = ({ enabled, onChange }: ICheck) => {
  return (
    <Switch
      checked={enabled}
      onChange={onChange}
      className="group inline-flex h-8 w-14 items-center rounded-full bg-gray-200 transition data-[checked]:bg-primary-600"
    >
      <span className="size-6 translate-x-1 rounded-full bg-white transition group-data-[checked]:translate-x-7" />
    </Switch>
  );
};
export default Toggle;
