import { isBiggerThanMaximum } from '@/helpers/is-bigger-than-maximum';
import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  length: Yup.number()
    .required('Length is required')
    .positive('Length must be a positive number')
    .min(1, 'Length must be at least 1')
    .test('MaxError', 'The maximum number must be below 10000', (value) =>
      isBiggerThanMaximum(value, 10000),
    )
    .typeError('Length must be a valid number'),
  width: Yup.number()
    .required('Width is required')
    .positive('Width must be a positive number')
    .min(1, 'Width must be at least 1')
    .test('MaxError', 'The maximum number must be below 10000', (value) =>
      isBiggerThanMaximum(value, 10000),
    )
    .typeError('Width must be a valid number'),
  height: Yup.number()
    .positive('Height must be a positive number')
    .test('MaxError', 'The maximum number must be below 10000', (value) =>
      isBiggerThanMaximum(value as number, 10000),
    )
    .typeError('Height must be a valid number')
    .nullable(),
  facilityIds: Yup.array()
    .of(
      Yup.object()
        .shape({
          value: Yup.string().required('Select a facility'),
          label: Yup.string().required('Select a facility'),
        })
        .required('Select at least one facility'),
    )
    .min(1, 'Select at least one facility')
    .required('Select at least one facility'),
});
