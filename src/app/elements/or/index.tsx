import { Text, TextStyle } from '../typography/text';

const Or = () => (
  <div className="flex h-10 w-full items-center justify-evenly">
    <span className="h-0 w-48 border" />
    <Text style={TextStyle.BodySmMedium} value="or" className="text-gray-600" />
    <span className="h-0 w-48 border" />
  </div>
);

export default Or;
