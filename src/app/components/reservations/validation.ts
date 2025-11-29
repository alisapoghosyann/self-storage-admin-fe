import * as Yup from 'yup';

interface IYupTest {
  context: Yup.TestContext<Yup.AnyObject>;
  type: 'Card' | 'Cash' | 'Check' | 'ACH';
}

const checkMethod = ({ context, type }: IYupTest) => {
  const method = context?.from?.[0]?.value?.method;
  return method === type;
};

export const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .matches(/^[A-Za-z\s]*$/, 'First Name must only contain letters and spaces')
    .transform((value) => value.trim())
    .required('First Name is required')
    .max(50, 'Must not exceed 50 characters'),
  lastName: Yup.string()
    .matches(/^[A-Za-z\s]*$/, 'First Name must only contain letters and spaces')
    .transform((value) => value.trim())
    .required('First Name is required')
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
          .transform((value) => (value ? String(value) : ''))
          .max(19, 'Phone Number must be at most 18 characters'),
        extension: Yup.number()
          .nullable()
          .min(1, 'Extension must be at least 1')
          .integer(),
        SMSCapable: Yup.boolean().nullable(),
      }),
    )
    .min(1, 'At least one phone number is required'),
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
    .min(1, 'At least one address is required')
    .required('Address is required'),
  facilityIds: Yup.object({
    value: Yup.string(),
    label: Yup.string(),
  }),
  packageName: Yup.string().required('Package is required'),
  packageType: Yup.object()
    .shape({
      id: Yup.number(),
      isActive: Yup.boolean(),
      name: Yup.string(),
      price: Yup.number(),
      unitId: Yup.number(),
      units: Yup.array(),
    })
    .required('Package type is required'),
  merchandise: Yup.array().of(
    Yup.object().shape({
      id: Yup.number(),
      name: Yup.string(),
      count: Yup.number(),
    }),
  ),
  lienHolders: Yup.string(),
  vehicle: Yup.array().of(
    Yup.object().shape({
      make: Yup.string().required('Make is required'),
      model: Yup.string().required('Model is required'),
      vin: Yup.string(),
      licensePlateNumber: Yup.string(),
      licensePlateState: Yup.string(),
      description: Yup.string(),
    }),
  ),
  insuranceProvider: Yup.string().required(),
  insuranceCompany: Yup.object().nullable().shape({
    value: Yup.string(),
    label: Yup.string(),
  }),
  insuranceTier: Yup.string()
    .nullable()
    .test(
      'insuranceTier',
      'You must select a tier if you select an insurance company',
      (value, context) => {
        const insuranceProvider = context?.from?.[0].value.insuranceProvider;
        if (insuranceProvider === 'company' && !value) return false;
        return true;
      },
    ),
  payment: Yup.object().shape({
    total: Yup.number().nullable(),
    method: Yup.string().required(),
    card: Yup.string().nullable(),
    change: Yup.string().test(
      'change',
      'Change is required',
      (value, context) => {
        const check = checkMethod({ context, type: 'Cash' });
        if (check) return !!value;
        return true;
      },
    ),
    checkNumber: Yup.string()
      .nullable()
      .test('checkNumber', 'Check number is required', (value, context) => {
        const check = checkMethod({ context, type: 'Check' });
        if (check) return !!value;
        return true;
      }),
    amount: Yup.string()
      .nullable()
      .test('amount', 'Amount number is required', (value) => {
        return !!value && !isNaN(+value) && +value > 1;
      }),
    routineNumber: Yup.string()
      .nullable()
      .test('routineNumber', 'Routine number is required', (value, context) => {
        const check = checkMethod({ context, type: 'ACH' });
        if (check) return !!value;
        return true;
      }),
    accountNumber: Yup.string()
      .nullable()
      .test('routineNumber', 'Routine number is required', (value, context) => {
        const check = checkMethod({ context, type: 'ACH' });
        if (check) return !!value;
        return true;
      }),
  }),
  contact: Yup.array().of(
    Yup.object().shape({
      firstName: Yup.string(),
      lastName: Yup.string(),
      email: Yup.string().email('Enter a valid email address'),
      phoneNumbers: Yup.array().of(
        Yup.object().shape({
          id: Yup.number().optional(),
          phoneCountryCode: Yup.number().positive().integer().nullable(),
          phoneNumber: Yup.string()
            .transform((value) => (value ? String(value) : ''))
            .max(19, 'Phone Number must be at most 18 characters'),
          extension: Yup.number()
            .nullable()
            .min(1, 'Extension must be at least 1')
            .integer(),
          SMSCapable: Yup.boolean().nullable(),
        }),
      ),
      addresses: Yup.array()
        .of(
          Yup.object().shape({
            streetAddress: Yup.string().transform((value) => value?.trim()),
            city: Yup.string().transform((value) => value?.trim()),
            state: Yup.string().transform((value) => value?.trim()),
            postalCode: Yup.string().transform((value) => value?.trim()),
            country: Yup.string().transform((value) => value?.trim()),
          }),
        )
        .nullable(),
      note: Yup.string().transform((value) => value?.trim()),
      accessCode: Yup.string().transform((value) => value?.trim()),
    }),
  ),
});
