import { useFormContext } from 'react-hook-form';
import useFormPersist from 'react-hook-form-persist';

const FormPersist = ({
  formKey,
  exclude,
}: {
  formKey: string;
  exclude?: string[];
}) => {
  const { watch, setValue } = useFormContext();

  useFormPersist(formKey, {
    watch,
    setValue,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
    exclude: [...(exclude ? exclude : [])],
  });

  return null;
};

export default FormPersist;
