import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required')
    .email('Enter a valid email address')
    .test(
      'crud-users-email-validation',
      'Enter a valid email address',
      function (value) {
        if (!value) {
          return false;
        }
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      },
    ),
  firstName: Yup.string()
    .matches(/^[A-Za-z\s]*$/, 'First Name must only contain letters and spaces')
    .transform((value) => value.trim())
    .required('First Name is required')
    .max(50, 'Must not exceed 50 characters'),
  lastName: Yup.string()
    .matches(/^[A-Za-z\s]*$/, 'Last Name must only contain letters and spaces')
    .required('Last Name is required')
    .transform((value) => value.trim())
    .max(50, 'Must not exceed 50 characters'),
  jobTitle: Yup.string()
    .matches(/^[A-Za-z\s]*$/, 'Job title must only contain letters and spaces')
    .required('Job Title is required')
    .max(50, 'Must not exceed 50 characters'),
  phoneNumbers: Yup.array()
    .of(
      Yup.object().shape({
        id: Yup.number().optional(),
        phoneCountryCode: Yup.number().positive().integer().nullable(),
        phoneNumber: Yup.string()
          .required('Phone Number is required')
          .transform((value) => (value ? String(value) : ''))
          .max(19, 'Phone Number must be at most 18 characters'),
        extension: Yup.number()
          .nullable()
          .min(1, 'Extension must be at least 1')
          .integer(),
        SMSCapable: Yup.boolean().nullable(),
      }),
    )
    .min(1, 'At least one phone number is required')
    .required('Phone Number is required'),
  chosenFacilities: Yup.array()
    .of(
      Yup.object().shape({
        id: Yup.number().required('Facility ID is required'),
        name: Yup.string().required('Facility Name is required'),
      }),
    )
    .min(1, 'At least one facility must be selected')
    .required('At least one facility must be selected'),
  chosenPermissions: Yup.array()
    .of(
      Yup.object().shape({
        facility: Yup.string().required(),
        permissions: Yup.array()
          .of(
            Yup.object().shape({
              name: Yup.string().required('Permission name is required'),
              id: Yup.number().required('Permission ID is required'),
            }),
          )
          .min(1, 'At least one permission must be selected per facility')
          .required('At least one permission must be selected per facility'),
      }),
    )
    .min(1, 'At least one facility must have permissions selected')
    .required('Permissions are required'),
});
