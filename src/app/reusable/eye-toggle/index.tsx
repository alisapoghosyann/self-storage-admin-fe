import EyeOnIcon from '@/assets/icons/eye-on.svg';
import EyeIcon from '@/assets/icons/eye-off.svg';

interface IToggleEye {
  isShown: boolean;
}
const ToggleEyeInput = ({ isShown }: IToggleEye) => {
  return <>{isShown ? <EyeIcon /> : <EyeOnIcon />}</>;
};

export default ToggleEyeInput;
