import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  packageName: Yup.string().required('Package Name is required'),
  unitDimension: Yup.object()
    .required('Unit Dimension is required')
    .shape({
      value: Yup.string().required('Unit Dimension is required'),
      label: Yup.string().required('Unit Dimension is required'),
    }),
  packageImage: Yup.mixed()
    .nullable()
    .test(
      'fileType',
      'Unsupported file format. Only JPG, PNG, SVG are allowed',
      (value) => {
        if (!value) return true;

        if (typeof value === 'string') return true;

        if (Array.isArray(value) && value.length > 0) {
          return ['image/jpeg', 'image/png', 'image/svg+xml'].includes(
            value[0].type,
          );
        }

        return false;
      },
    )
    .test(
      'fileSize',
      'File size must be less than or equal to 5MB',
      (value) => {
        if (!value) return true;

        if (Array.isArray(value) && value.length > 0) {
          return value[0].size <= 5 * 1024 * 1024;
        }

        return true;
      },
    ),

  facilityIds: Yup.object({
    value: Yup.string().required('Select a facility'),
    label: Yup.string().required('Select a facility'),
  }).required('Select at least one facility'),
  typeName: Yup.array()
    .of(
      Yup.object().shape({
        typeName: Yup.string().required('Type Name is required'),
        exampleUnit: Yup.object()
          .required('Example Unit is required')
          .shape({
            value: Yup.string().required('Unit is required'),
            label: Yup.string().required('Label is required'),
          }),
      }),
    )
    .min(1, 'At least one type is required'),
});
