import * as Yup from 'yup';

export const validationSchema = Yup.object({
  name: Yup.string().required('Unit Name is required'),
  facilityIds: Yup.object({
    value: Yup.string().required('Select a facility'),
    label: Yup.string().required('Select a facility'),
  })
    .required('Select at least one facility')
    .required('Select at least one facility'),
  pricingGroupId: Yup.object({
    value: Yup.string().required('Select a pricing group'),
    label: Yup.string().required('Select a pricing group'),
  }).required('Select a pricing group'),
  rentable: Yup.boolean().default(false),
  width: Yup.string()
    .required('Door Width is required')
    .max(50, 'Width must be less than 1000')
    .test(
      'is-less-than-1000',
      'Width must be less than 1000',
      (value) => value !== undefined && Number(value) <= 1000,
    ),
  height: Yup.string()
    .required('Door Height is required')
    .max(20, 'Height must be less than 1000')
    .test(
      'is-less-than-1000',
      'Height must be less than 1000',
      (value) => value !== undefined && Number(value) <= 1000,
    ),
  unitDimensionsId: Yup.object({
    value: Yup.string().required('Select a unit dimension'),
    label: Yup.string().required('Select a unit dimension'),
  }).required('Select a unit dimension'),
});
