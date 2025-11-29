import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .matches(/^[A-Za-z\s]*$/, 'First Name must only contain letters and spaces')
    .transform((value) => value.trim())
    .required('First Name is required')
    .max(50, 'Must not exceed 50 characters'),
  lastName: Yup.string()
    .matches(/^[A-Za-z\s]*$/, 'Last Name must only contain letters and spaces')
    .transform((value) => value.trim())
    .required('Last Name is required')
    .max(50, 'Must not exceed 50 characters'),
  email: Yup.string()
    .email('Enter a valid email address')
    .required('Email is required'),
  phoneNumbers: Yup.array()
    .of(
      Yup.object().shape({
        id: Yup.number().optional(),
        phoneCountryCode: Yup.number().positive().integer().nullable(),
        phoneNumber: Yup.string()
          .required('Phone Number is required')
          .matches(
            /^\+1\s?\(\d{3}\)\s?\d{3}\s?-\s?\d{4}$/,
            'Enter a valid phone number in the format: +1 (XXX) XXX - XXXX',
          )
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
  facilityAddress: Yup.array()
    .of(
      Yup.object().shape({
        streetAddress: Yup.string().required('Street Address is required'),
        city: Yup.string().required('City is required'),
        state: Yup.string().required('State is required'),
        postalCode: Yup.string().required('Postal Code is required'),
        country: Yup.string().required('Country is required'),
      }),
    )
    .min(1, 'At least one facility address is required')
    .required('Facility Address is required'),
  facilityIds: Yup.object({
    value: Yup.string(),
    label: Yup.string(),
  }),
});

export default validationSchema;
