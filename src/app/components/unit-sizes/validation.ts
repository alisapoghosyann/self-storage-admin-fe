import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  name: Yup.string()
    .required('Size Name is required')
    .matches(/^[a-zA-Z0-9\s]+$/, 'Size Name cannot contain special characters'),
  min_size_sqft: Yup.number()
    .required('Min Sqft is required')
    .positive('Min Sqft must be a positive number')
    .lessThan(
      Yup.ref('max_size_sqft'),
      'Min Sqft cannot be greater than Max Sqft',
    )
    .min(1, 'Min Sqft must be at least 1')
    .typeError('Min Sqft must be a valid number'),
  max_size_sqft: Yup.number()
    .required('Max Sqft is required')
    .positive('Max Sqft must be a positive number')
    .moreThan(
      Yup.ref('min_size_sqft'),
      'Max Sqft must be greater than Min Sqft',
    )
    .typeError('Max Sqft must be a valid number'),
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
