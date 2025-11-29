import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  profileLogo: Yup.mixed()
    .required('Profile logo is required')
    .test(
      'fileType',
      'Unsupported file format. Only JPG, PNG, SVG are allowed',
      (file) =>
        file &&
        ['image/jpeg', 'image/png', 'image/svg+xml'].includes(
          (file as File[])[0]?.type,
        ),
    )
    .test(
      'fileSize',
      'File size must be less than or equal to 10MB',
      (file) => file && (file as File[])[0]?.size <= 10 * 1024 * 1024,
    ),
  firstName: Yup.string().required('First Name is required'),
  lastName: Yup.string(),
  phoneNumber: Yup.string().required('Phone Number is required'),
});
