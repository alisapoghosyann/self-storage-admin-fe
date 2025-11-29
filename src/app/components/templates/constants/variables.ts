import { ITemplateType } from '../interfaces/template.interface';

export const getVariablesByType = (type: ITemplateType) => {
  switch (type) {
    case 'agreement':
      return ['firstName', 'lastName', 'email', 'signature'];
    default:
      return ['firstName', 'lastName', 'email'];
  }
};
