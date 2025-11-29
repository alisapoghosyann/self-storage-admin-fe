import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  name: Yup.string().required('Template Name is required'),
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
    .max(1, 'In current version can select only one')
    .required('Select at least one facility'),
});
