import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  name: Yup.string()
    .required('Name is required')
    .matches(
      /^[a-zA-Z0-9 ]+$/,
      'Only letters, numbers, and spaces are allowed',
    ),
  description: Yup.string()
    .max(150, 'Description must not exceed 150 characters')
    .optional(),
  category: Yup.object()
    .shape({
      value: Yup.string().required('Select a category'),
      label: Yup.string().required('Select a category'),
    })
    .required('Category is required'),
  amount: Yup.string()
    .required('Amount is required')
    .test('is-valid-number', 'Amount must be a number', (val) =>
      !val || isNaN(Number(val)) ? false : true,
    )
    .test('is-positive', 'Amount must be positive number ', (val) =>
      !val || Number(val) < 0 ? false : true,
    )
    .test('max', 'Amount can not exceed 10000', (val) =>
      !val || Number(val) > 10000 ? false : true,
    ),
  facilityIds: Yup.array()
    .of(
      Yup.object()
        .shape({
          value: Yup.number().required('Select a facility'),
          label: Yup.string().required('Select a facility'),
        })
        .required('Select at least one facility'),
    )
    .min(1, 'Select at least one facility')
    .required('Select at least one facility'),
});
