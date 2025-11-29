import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  name: Yup.string().required('Company name is required'),
  tiers: Yup.array()
    .of(
      Yup.object().shape({
        coverageAmount: Yup.string()
          .required('Coverage Amount is required')
          .nonNullable(),
        premiumAmount: Yup.string()
          .required('Premium Amount is required')
          .nonNullable(),
      }),
    )
    .min(1, 'At least one tier is required'),
  facilityIds: Yup.array()
    .of(
      Yup.object().shape({
        value: Yup.string().required(),
        label: Yup.string().required(),
      }),
    )
    .min(1, 'Select at least one facility'),
});
