import { IOpeningHours } from '@/types/time-slot/type';
import * as Yup from 'yup';

export const timeSlotValidation = Yup.array()
  .of(
    Yup.object()
      .shape({
        dayOfWeek: Yup.string()
          .oneOf(
            ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
            'Invalid day of the week',
          )
          .required('Day of the week is required'),
        openingHours: Yup.array()
          .of(
            Yup.object().shape({
              from: Yup.string()
                .required('Starting hour is required')
                .test(
                  'is-before',
                  'Choose an end time later than the start time.',
                  function () {
                    const { from, to } = this.parent;
                    if (!from || !to) return true;
                    const getMinutes = (time: string) => {
                      const [hours, minutes] = time.split(':').map(Number);
                      return hours * 60 + minutes;
                    };

                    return getMinutes(from) < getMinutes(to);
                  },
                ),
              to: Yup.string().required('Ending hour is required'),
            }),
          )
          .required('Opening hours are required')
          .test(
            'no-overlapping-times',
            'Times overlap with another set of times.',
            function (openingHours: IOpeningHours[] | undefined) {
              const errors = [];
              if (!openingHours) return true;
              for (let i = 0; i < openingHours.length; i++) {
                const current = openingHours[i];
                for (let j = 0; j < openingHours.length; j++) {
                  if (i !== j) {
                    const compare = openingHours[j];
                    if (
                      current.from &&
                      compare.to &&
                      current.to &&
                      compare.from
                    ) {
                      if (
                        (current.from < compare.to &&
                          current.to > compare.from) ||
                        (current.from === compare.from &&
                          current.to === compare.to)
                      ) {
                        errors.push(
                          this.createError({
                            path: `${this.path}[${i}].from`,
                            message: 'Times overlap with another set of times.',
                          }),
                        );
                        break;
                      }
                    }
                  }
                }
              }
              if (errors.length > 0) throw new Yup.ValidationError(errors);
              return true;
            },
          ),
      })
      .required(),
  )
  .required();
