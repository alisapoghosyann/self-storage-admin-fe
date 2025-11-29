import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import PrintIcon from '@/assets/icons/print.svg';

const PrintTableData = () => {
  return (
    <Button
      onClick={() => window.print()}
      variant="ghost"
      className="flex items-center gap-2"
    >
      <PrintIcon />
      <Text style={TextStyle.BodySmMedium} value="Print" />
    </Button>
  );
};

export default PrintTableData;
