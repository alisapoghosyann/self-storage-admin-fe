import { Text, TextStyle } from '@/app/elements/typography/text';

type RateKey = 'rentalRate' | 'merchandiseRate' | 'feeRate';
type Facility = {
  id: number;
  name: string;
};

type UnavailableRate = {
  id: number;
  name: string;
  rentalRate?: number;
  merchandiseRate?: number;
  feeRate?: number;
  facilities: Facility[];
};

const InfoNote = ({
  getDataOfUnavailableRate,
  nameOfRate,
}: {
  getDataOfUnavailableRate: (nameOfRate: RateKey) => UnavailableRate;
  nameOfRate: RateKey;
}) => {
  const rate = getDataOfUnavailableRate(nameOfRate);
  if (!rate) return null;

  const taxName = rate.name;
  const value = rate[nameOfRate] ?? 0;
  const facilityNames = rate.facilities.map((f) => f.name).join(', ');
  const formatRateName =
    nameOfRate === 'rentalRate'
      ? 'Rental'
      : nameOfRate === 'feeRate'
        ? 'Fee'
        : 'Merchandise';

  return (
    <Text
      value={
        <>
          <span className="font-semibold">{facilityNames} </span>{' '}
          {rate.facilities.length > 1 ? 'facilities' : 'facility'} already{' '}
          {rate.facilities.length > 1 ? 'have' : 'has a'} {formatRateName} tax
          rate of{' '}
          <span className="font-semibold">
            {' '}
            {value % 100 === 0
              ? String(value / 100).concat('.00')
              : value / 100}{' '}
            %{' '}
          </span>{' '}
          set under the <span className="font-semibold">{taxName}</span> tax.
        </>
      }
      style={TextStyle.BodySmallRegular}
      className="text-gray-600"
    />
  );
};

export default InfoNote;
