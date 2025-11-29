import EyeOnIcon from '@/assets/icons/eye-on.svg';
import EyeIcon from '@/assets/icons/eye-off.svg';

interface IToggleEye {
  isShown: boolean;
}
const ToggleEye = ({ isShown }: IToggleEye) => {
  return <>{!isShown ? <EyeIcon /> : <EyeOnIcon />}</>;
};

export default ToggleEye;
