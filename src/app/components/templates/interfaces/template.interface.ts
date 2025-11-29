export interface ICreateDocumentTemplate {
  name: string;
  type: string;
  variables: string[];
  facilityIds: number[];
}

export const TemplateTypesEnum = {
  agreement: 'agreement',
  billing: 'billing',
} as const;

export type ITemplateType = keyof typeof TemplateTypesEnum;
