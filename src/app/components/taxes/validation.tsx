import * as Yup from 'yup';

const rateField = Yup.string()
  .notRequired()
  .test('is-number', 'Enter a valid number', (value) => {
    if (!value) return true;
    return !isNaN(Number(value));
  })
  .test(
    'is-valid-rate',
    'Enter a valid rate (max 2 decimals, 0-100)',
    (value) => {
      if (!value) return true;
      const isValidFormat = /^\d{1,3}(\.\d{1,2})?$/.test(value);
      const num = Number(value);
      return isValidFormat && num >= 0 && num <= 100;
    },
  );
export const validationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  description: Yup.string().nullable().notRequired(),

  facilityIds: Yup.array()
    .of(
      Yup.object({
        value: Yup.mixed<number>().required('Select a facility'),
        label: Yup.string().required('Select a facility'),
      }),
    )
    .min(1, 'Select at least one facility')
    .required('Select at least one facility'),

  rentalRate: rateField,
  merchandiseRate: rateField,
  feeRate: rateField,
}).test('at-least-one-rate', '', (value) => {
  const { rentalRate, merchandiseRate, feeRate } = value || {};
  return !!(rentalRate || merchandiseRate || feeRate);
});

export type FormValues = Yup.InferType<typeof validationSchema>;
