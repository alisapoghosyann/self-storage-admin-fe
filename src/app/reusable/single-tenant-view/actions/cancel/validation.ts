import * as Yup from 'yup';

export const schema = Yup.object().shape({
  rental: Yup.number(),
  taxes: Yup.number(),
  merchandise: Yup.array().of(
    Yup.object().shape({
      id: Yup.number().required(),
      amount: Yup.number().required(),
    }),
  ),
  fees: Yup.array().of(
    Yup.object().shape({
      id: Yup.number().required(),
      amount: Yup.number().required(),
    }),
  ),
  insurance: Yup.array().of(
    Yup.object().shape({
      amount: Yup.number().required(),
    }),
  ),
  step: Yup.number().min(1).max(2),
});
