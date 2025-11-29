import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  url: Yup.string()
    .url('Invalid URL format')
    .required('Website URL is required'),
  recipientEmail: Yup.string()
    .email('Invalid email address')
    .required('Recipient Email Address is required'),
  senderEmail: Yup.string()
    .email('Invalid email address')
    .required('Sender Email Address is required'),
  faviconImage: Yup.array()
    .nullable()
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
