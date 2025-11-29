import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  companyLogo: Yup.mixed<File[] | string>()
    .test(
      'fileType',
      'Unsupported file format. Only JPG, PNG, SVG are allowed',
      (file) => {
        if (Array.isArray(file) && file.length == 0) return true;
        if (typeof file === 'string') return true;
        return (
          file &&
          ['image/jpeg', 'image/png', 'image/svg+xml'].includes(
            (file as File[])[0]?.type,
          )
        );
      },
    )
    .test(
      'fileSize',
      'File size must be less than or equal to 10MB',
      (file) => {
        if (Array.isArray(file) && file.length == 0) return true;
        if (typeof file === 'string') return true;
        return file && (file as File[])[0]?.size <= 10 * 1024 * 1024;
      },
    ),
  companyName: Yup.string().required('Company Name is required'),
});
