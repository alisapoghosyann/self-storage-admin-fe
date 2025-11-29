import * as Yup from 'yup';
import { timeSlotValidation } from './validate-time-slots';
import { FacilityFormValues } from '@/types/time-slot/type';

const regexPatterns = {
  instagram: /^(https:\/\/|www\.)?(www\.)?instagram\.com\/.*$/,
  facebook: /^(https:\/\/|www\.)?(www\.)?facebook\.com\/.*$/,
  googleMyBusiness:
    /^(https:\/\/|www\.)?(www\.)?business\.google\.com\/.*$|^(https:\/\/|www\.)?(www\.)?google\.com\/maps\/.*$/,
  youtube:
    /^(https?:\/\/)?(www\.)?youtube\.com\/(channel\/[A-Za-z0-9_-]{24}|c\/[A-Za-z0-9_-]+|user\/[A-Za-z0-9_-]+|watch\?v=[A-Za-z0-9_-]{11}|@[\w\-]+)(.*)?$/,
  linkedin: /^(https:\/\/|www\.)?(www\.)?linkedin\.com\/in\/.*$/,
  tiktok: /^(https:\/\/|www\.)?(www\.)?tiktok\.com\/@?[A-Za-z0-9_.-]+$/,
  pinterest: /^(https:\/\/|www\.)?(www\.)?pinterest\.com\/.*$/,
  x: /^(https:\/\/|www\.)?(www\.)?x\.com\/.*$/,
  yelp: /^(https:\/\/|www\.)?(www\.)?yelp\.com\/biz\/.*$/,
  nextdoor: /^(https:\/\/|www\.)?(www\.)?nextdoor\.com\/(profile|pages)\/.*$/,
  googleAds: /^(https:\/\/|www\.)?(www\.)?ads\.google\.com\/.*$/,
  facebookAds: /^(https:\/\/|www\.)?(www\.)?facebook\.com\/ads\/.*$/,
};
const validUrlPattern = /^(https?:\/\/|www\.)[a-zA-Z0-9.-]+/;
export const fileValidationSchema: Yup.ObjectSchema<FacilityFormValues> =
  Yup.object().shape({
    id: Yup.number().optional(),
    name: Yup.string().optional(),
    facilityLogoImageUrl: Yup.string().optional(),
    landingPageImageUrl: Yup.string().optional(),
    address: Yup.array()
      .of(
        Yup.object().shape({
          country: Yup.string().optional(),
          state: Yup.string().optional(),
          city: Yup.string().optional(),
          streetAddress: Yup.string().optional(),
          postalCode: Yup.string().optional(),
        }),
      )
      .optional(),

    facilityLogo: Yup.array()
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

    facilityName: Yup.string().required('Facility Name is required'),
    facilityAddress: Yup.object()
      .shape({
        streetAddress: Yup.string(),
        city: Yup.string().optional(),
        state: Yup.string().optional(),
        postalCode: Yup.string().optional(),
        country: Yup.string().optional(),
      })
      .required('Address is required'),

    socialMedia: Yup.array()
      .of(
        Yup.object().shape({
          url: Yup.string()
            .required('The URL is required')
            .test(
              'valid-url-format',
              'Invalid URL format. Must start with http, https, or www.',
              (value) => {
                if (!value) return false;
                return validUrlPattern.test(value);
              },
            )

            .test(
              'valid-social-media-url',
              'This social media link is not supported.',
              (value) => {
                if (!value) return false;
                const normalizedUrl = value.startsWith('www.')
                  ? `https://${value}`
                  : value;

                return Object.values(regexPatterns).some((pattern) =>
                  pattern.test(normalizedUrl),
                );
              },
            ),
        }),
      )
      .required('The URL is required')
      .min(1, 'At least one social media entry is required')
      .test('unique-url', 'This URL has already been added.', function (value) {
        if (!value || value.length === 0) return true;

        const normalize = (url: string) =>
          url
            .trim()
            .toLowerCase()
            .replace(/^https?:\/\//, '')
            .replace(/^www\./, '')
            .replace(/\/$/, '');

        const urls = value.map((item) => normalize(item.url));
        const uniqueUrls = new Set(urls);

        if (urls.length !== uniqueUrls.size) {
          return this.createError({
            path: `${this.path}[${urls.findIndex(
              (url, index) => urls.indexOf(url) !== index,
            )}].url`,
            message: 'This URL has already been added.',
          });
        }

        return true;
      }),

    fileName: Yup.string().optional(),
    workingHours: timeSlotValidation.optional(),
    phoneNumbers: Yup.array()
      .of(
        Yup.object().shape({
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
  });

export const websiteValidationSchema = Yup.object().shape({
  webSite: Yup.object()
    .shape({
      value: Yup.string().required('Please select a website'),
      label: Yup.string().required('Please select a website'),
    })
    .required('Please select a website'),
});

export const createWebSiteValidationSchema = Yup.object().shape({
  url: Yup.string()
    .matches(
      /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/,
      'URL must contain "https://" or "http://"',
    )
    .required('Please enter website'),
  recipientEmail: Yup.string()
    .email('Invalid email address')
    .required('Please enter email'),
  senderEmail: Yup.string()
    .email('Invalid email address')
    .required('Please enter email'),
});
