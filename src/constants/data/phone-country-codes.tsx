import AustriaIcon from '@/assets/icons/flags/AT.svg';
import BelgiumIcon from '@/assets/icons/flags/BE.svg';
import BulgariaIcon from '@/assets/icons/flags/BG.svg';
import CroatiaIcon from '@/assets/icons/flags/HR.svg';
import CyprusIcon from '@/assets/icons/flags/CY.svg';
import CzechRepublicIcon from '@/assets/icons/flags/CZ.svg';
import DenmarkIcon from '@/assets/icons/flags/DK.svg';
import EstoniaIcon from '@/assets/icons/flags/EE.svg';
import FinlandIcon from '@/assets/icons/flags/FI.svg';
import FranceIcon from '@/assets/icons/flags/FR.svg';
import GermanyIcon from '@/assets/icons/flags/DE.svg';
import GreeceIcon from '@/assets/icons/flags/GR.svg';
import HungaryIcon from '@/assets/icons/flags/HU.svg';
import IrelandIcon from '@/assets/icons/flags/IE.svg';
import ItalyIcon from '@/assets/icons/flags/IT.svg';
import LatviaIcon from '@/assets/icons/flags/LV.svg';
import LithuaniaIcon from '@/assets/icons/flags/LT.svg';
import LuxembourgIcon from '@/assets/icons/flags/LU.svg';
import MaltaIcon from '@/assets/icons/flags/MT.svg';
import NetherlandsIcon from '@/assets/icons/flags/NL.svg';
import PolandIcon from '@/assets/icons/flags/PL.svg';
import PortugalIcon from '@/assets/icons/flags/PT.svg';
import RomaniaIcon from '@/assets/icons/flags/RO.svg';
import SlovakiaIcon from '@/assets/icons/flags/SK.svg';
import SloveniaIcon from '@/assets/icons/flags/SI.svg';
import SpainIcon from '@/assets/icons/flags/ES.svg';
import SwedenIcon from '@/assets/icons/flags/SE.svg';
import USAIcon from '@/assets/icons/flags/US.svg';
import { OptionTypeWithIcon } from '@/types/data-types/data';

const phoneCountryCodes: OptionTypeWithIcon[] = [
  {
    value: 43,
    label: '+43',
    flagIcon: <AustriaIcon />,
  },
  {
    value: 32,
    label: '+32',
    flagIcon: <BelgiumIcon />,
  },
  {
    value: 359,
    label: '+359',
    flagIcon: <BulgariaIcon />,
  },
  {
    value: 385,
    label: '+385',
    flagIcon: <CroatiaIcon />,
  },
  {
    value: 357,
    label: '+357',
    flagIcon: <CyprusIcon />,
  },
  {
    value: 420,
    label: '+420',
    flagIcon: <CzechRepublicIcon />,
  },
  {
    value: 45,
    label: '+45',
    flagIcon: <DenmarkIcon />,
  },
  {
    value: 372,
    label: '+372',
    flagIcon: <EstoniaIcon />,
  },
  {
    value: 358,
    label: '+358',
    flagIcon: <FinlandIcon />,
  },
  {
    value: 33,
    label: '+33',
    flagIcon: <FranceIcon />,
  },
  {
    value: 49,
    label: '+49',
    flagIcon: <GermanyIcon />,
  },
  {
    value: 30,
    label: '+30',
    flagIcon: <GreeceIcon />,
  },
  {
    value: 36,
    label: '+36',
    flagIcon: <HungaryIcon />,
  },
  {
    value: 353,
    label: '+353',
    flagIcon: <IrelandIcon />,
  },
  {
    value: 39,
    label: '+39',
    flagIcon: <ItalyIcon />,
  },
  {
    value: 371,
    label: '+371',
    flagIcon: <LatviaIcon />,
  },
  {
    value: 370,
    label: '+370',
    flagIcon: <LithuaniaIcon />,
  },
  {
    value: 352,
    label: '+352',
    flagIcon: <LuxembourgIcon />,
  },
  {
    value: 356,
    label: '+356',
    flagIcon: <MaltaIcon />,
  },
  {
    value: 31,
    label: '+31',
    flagIcon: <NetherlandsIcon />,
  },
  {
    value: 48,
    label: '+48',
    flagIcon: <PolandIcon />,
  },
  {
    value: 351,
    label: '+351',
    flagIcon: <PortugalIcon />,
  },
  {
    value: 40,
    label: '+40',
    flagIcon: <RomaniaIcon />,
  },
  {
    value: 421,
    label: '+421',
    flagIcon: <SlovakiaIcon />,
  },
  {
    value: 386,
    label: '+386',
    flagIcon: <SloveniaIcon />,
  },
  {
    value: 34,
    label: '+34',
    flagIcon: <SpainIcon />,
  },
  {
    value: 46,
    label: '+46',
    flagIcon: <SwedenIcon />,
  },
  {
    value: 1,
    label: '+1',
    flagIcon: <USAIcon />,
  },
];

export const phoneCountryCodesMap = new Map(
  phoneCountryCodes.map((c) => [c.value, c]),
);

export default phoneCountryCodes;
