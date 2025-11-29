import * as Yup from 'yup';
import { ValidationError } from 'yup';

export const validationSchema = Yup.object().shape({
  name: Yup.string().required('Group Name is required'),
  basePrice: Yup.string()
    .required('Base price is required')
    .matches(/^\d{1,6}(\.\d{1,2})?$/, 'Enter a valid price'),
  pricingItems: Yup.array()
    .of(
      Yup.object().shape({
        pricingPeriod: Yup.string().required('Please select Monthly or Annual'),
        pricingPlatform: Yup.string().required('Please select Store or Web'),
        price: Yup.string()
          .required('Please enter a price value')
          .matches(/^\d{1,6}(\.\d{1,2})?$/, 'Enter a valid price'),
        currency: Yup.string(),
      }),
    )
    .test('unique-pricing-pairs', function (value) {
      const seen = new Set();
      if (!value) return false;
      let errors: ValidationError[] = [];
      for (let i = 0; i < value.length; i++) {
        const { pricingPeriod, pricingPlatform } = value[i];
        const pairKey = `${pricingPeriod}-${pricingPlatform}`;

        if (seen.has(pairKey) && pricingPeriod && pricingPlatform) {
          const path = `pricingItems.${i}.pricingPlatform`;
          errors = [
            ...errors,
            new ValidationError(
              'This pair already selected. Choose a different one.',
              '',
              path,
            ),
          ];
        }
        seen.add(pairKey);
      }
      const filteredErrors = errors.filter(Boolean);

      if (!filteredErrors.length) return true;
      return new ValidationError(filteredErrors);
    })
    .min(1, 'Add at least one price value')
    .required('Add at least one price value'),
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
