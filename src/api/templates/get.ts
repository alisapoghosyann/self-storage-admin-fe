import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_TEMPLATE } from './path';
import Cookies from 'js-cookie';
import {
  IGetAllTemplateData,
  ISingleTemplateDataById,
  ITemplateSearchQuery,
} from './interfaces';

const getTemplates = async ({
  page,
  pageSize,
  name,
  facilityIds,
  type,
}: ITemplateSearchQuery): Promise<IGetAllTemplateData> => {
  const companyId = Cookies.get('companyId') ?? '';

  const query = [
    `name=${name ?? ''}`,
    `pageSize=${pageSize}`,
    `page=${page}`,
    `facilityIds=${facilityIds}`,
    `type=${type}`,
  ]
    .filter(Boolean)
    .join('&');

  const result: IGetAllTemplateData = await API.get(
    `${PATH_TEMPLATE}/${companyId}/?${query}`,
  );
  return result;
};

const useTemplates = ({
  page,
  pageSize,
  name,
  facilityIds,
  type,
}: ITemplateSearchQuery) => {
  let facilityString = '';
  if (facilityIds && Array.isArray(facilityIds)) {
    facilityIds.forEach(
      (id, index) =>
        (facilityString += `${index === 0 ? '' : 'facilityIds='}${id}${index !== facilityIds?.length - 1 ? '&' : ''}`),
    );
  }
  return useQuery({
    queryKey: ['templateAll', page, pageSize, name, facilityIds, type],
    queryFn: () =>
      getTemplates({
        page,
        pageSize,
        name,
        facilityIds: facilityString,
        type,
      }),
  });
};

export { useTemplates };

const getTemplateById = async (templateId: number) => {
  const companyId = Cookies.get('companyId') ?? '';

  const result: ISingleTemplateDataById = await API.get(
    `${PATH_TEMPLATE}/${companyId}/${templateId}`,
  );

  return result;
};

const useTemplateById = (templateId?: number, isCreate?: boolean) => {
  return useQuery<ISingleTemplateDataById, Error>({
    queryKey: ['template', templateId],
    queryFn: () =>
      templateId
        ? getTemplateById(templateId)
        : Promise.reject(new Error('No template ID provided')),
    enabled: !!templateId && !isCreate,
  });
};

export { useTemplateById };
