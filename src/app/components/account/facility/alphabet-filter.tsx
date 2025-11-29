import { ALPHABET } from '@/constants/data/facility';
import { FacilityUnit } from '@/types/data-types/facilities';
import { twMerge } from 'tailwind-merge';

interface AlphabetFilterProps {
  groupedFacilities: Record<string, FacilityUnit[]>;
}

const AlphabetFilter: React.FC<AlphabetFilterProps> = ({
  groupedFacilities,
}) => {
  return (
    <div className="mb-6 flex flex-wrap border-b border-b-gray-200 pb-[14px]">
      {ALPHABET.map((letter) => (
        <a
          href={'#' + (groupedFacilities[letter] ? letter : '')}
          key={letter}
          className={twMerge(
            'h-6 w-6 p-0 text-sm font-normal',
            !groupedFacilities[letter] ? 'text-gray-400' : 'text-gray-900',
          )}
        >
          {letter}
        </a>
      ))}
    </div>
  );
};

export default AlphabetFilter;
