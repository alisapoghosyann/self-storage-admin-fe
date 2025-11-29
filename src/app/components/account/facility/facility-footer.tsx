import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { FacilityUnit } from '@/types/data-types/facilities';

interface DrawerFooterProps {
  handleSave: () => void;
  selectedFacilities: FacilityUnit[];
}

const DrawerFooter: React.FC<DrawerFooterProps> = ({
  handleSave,
  selectedFacilities,
}) => {
  return (
    <div className="flex justify-end pt-6">
      <Button
        onClick={handleSave}
        disabled={!selectedFacilities.length}
        className="px-7 py-[13px]"
      >
        <Text value="Save" style={TextStyle.BodySmBold} />
      </Button>
    </div>
  );
};

export default DrawerFooter;
