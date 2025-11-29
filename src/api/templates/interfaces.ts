import { ITemplateData } from '@/app/components/templates';

export const TemplateTypesEnum = {
  agreement: 'agreement',
  billing: 'billing',
} as const;

export type ITemplateType = keyof typeof TemplateTypesEnum;

export interface IDataForTemplateCreate {
  name: string;
  type: ITemplateType;
  docTemplate: File;
  templateImage: File;
  variables: string; // JSON string
  facilityIds: string; // JSON string
}

export interface IResponseTemplateDocumentData {
  message: string;
}

export interface CreateTemplateData {
  name: string;
  type: ITemplateType;
  docTemplate: File;
  templateImage: File;
  variables: string; // string[] as JSON string
  facilityIds: string; // number[] as JSON string
}

export interface IMutationResult {
  message: string;
}

export interface ISingleTemplateData {
  id: number;
  type: ITemplateType;
  isDefault: boolean;
  name: string;
  templateImage: string;
  createdAt: Date;
  updatedAt: Date;
  templateFacilities: { name: string; id: number }[];
  variables: string[];
}

export interface ISingleTemplateDataById extends ISingleTemplateData {
  jsonFile: ITemplateData;
}

export interface IGetAllTemplateData {
  data: ISingleTemplateData[];
  currentPage: number;
  totalPages: number;
  total: number;
}

export interface ITemplateSearchQuery {
  page?: string;
  pageSize?: string;
  facilityIds?: string | string[] | number[] | number;
  name?: string;
  type?: ITemplateType;
}

export interface UpdateTemplateData {
  name?: string;
  type?: ITemplateType;
  docTemplate?: File;
  templateImage?: File;
  variables?: string; // string[] as JSON string
  facilityIds?: string; // number[] as JSON string
}

export interface IChangeTemplateDefault {
  type?: ITemplateType;
}
