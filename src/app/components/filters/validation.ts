import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  name: Yup.string()
    .max(50, 'Filter Name must be at most 50 characters')
    .required('Filter Name is required'),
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
  options: Yup.array()
    .of(
      Yup.string()
        .required('Option value is required')
        .max(30, 'Filter option must be at most 30 characters'),
    )
    .min(1, 'At least one option is required')
    .required('Options are required'),
});
