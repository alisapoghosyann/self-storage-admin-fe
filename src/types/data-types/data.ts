export type CheckVariant = 'secondary' | 'active' | 'checked' | 'error';
export type NestedContent = {
  title: string;
  hasDelete?: boolean;
  formComponent: React.ReactNode;
  info: InfoArray;
  onDelete?: () => void;
  error: boolean;
};

export type InfoItem = {
  title: string | number | null;
  value: string | number | null;
  img?: string;
};

export type InfoArray = InfoItem[];

export type FormStep = {
  title: string;
  formComponent?: React.ReactNode;
  hasAdd?: boolean;
  hasDelete?: boolean;
  nestedContent?: NestedContent[];
  info?: InfoArray;
  onDelete?: () => void;
  isFormValid: boolean;
  error?: boolean;
  onNext?: (isForNextStep?: boolean) => Promise<void>;
  hasCustomAddButtonText?: string;
  onAdd?: () => void;
};

export interface ISelectedFacility {
  value: number;
  label: string;
}

export interface FacilityData {
  id: number;
  name: string;
}

export interface ICatchErrorMessage {
  response: { data: { message: string } };
}

export interface OptionTypeWithIcon {
  value: number | string;
  label: string;
  flagIcon: React.ReactNode;
}
