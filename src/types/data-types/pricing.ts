import { PricingGroupTitleEnum } from '@/types/enums/enums';

export interface PricingGroup {
  name: string;
  store: string;
  web: string;
  id: number;
}

export interface FormSchemaType {
  priceGroupName: string;
  [PricingGroupTitleEnum.AnnualWebPrice]: {
    period: 'monthly' | 'annual';
    type: 'store' | 'web';
    setValue: string;
  };
  [PricingGroupTitleEnum.SelectPricingTypes]: {
    period: 'monthly' | 'annual';
    type: 'store' | 'web';
    setValue: string;
  };
}
