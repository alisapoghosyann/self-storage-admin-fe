import TextArea from '@/app/elements/textarea';
import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

const StoredItemsDetails = () => {
  const { setValue, getValues } = useFormContext();

  useEffect(() => {
    setValue('storedItemsValid', true);
  }, []);
  return (
    <div>
      <TextArea
        label="Lien Holders"
        id="1"
        value={getValues('lienHolders')}
        placeholder="Lien Holders"
        maxLength={150}
        onChange={(e) => setValue('lienHolders', e.target.value)}
      />
    </div>
  );
};

export default StoredItemsDetails;
