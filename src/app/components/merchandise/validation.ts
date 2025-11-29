import * as Yup from 'yup';

export const validationSchema = ({ merchandisImageNullable = false } = {}) =>
  Yup.object().shape({
    merchandiseImage: Yup.array()
      .test(
        'required-when-not-editing',
        'Image is required',
        (files) => merchandisImageNullable || (files && files.length > 0),
      )
      .test(
        'fileType',
        'Unsupported file format. Only JPG, PNG, SVG are allowed',
        (files) =>
          !files ||
          files.length === 0 ||
          ['image/jpeg', 'image/png', 'image/svg+xml'].includes(files[0].type),
      )
      .test(
        'fileSize',
        'File size must be less than or equal to 5MB',
        (files) =>
          !files || files.length === 0 || files[0].size <= 5 * 1024 * 1024,
      ),

    name: Yup.string().required('Merchandise Name is required'),
    prices: Yup.array()
      .of(
        Yup.object().shape({
          price: Yup.string().required('Price is required'),
          inventory: Yup.string().required('Inventory is required'),
        }),
      )
      .required('At least one facility merchandise is required')
      .min(1, 'At least one facility merchandise is required'),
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
