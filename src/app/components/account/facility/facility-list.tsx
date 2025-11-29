import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import CustomCheckbox from '@/app/reusable/checkbox/checkbox';
import Spinner from '@/app/reusable/spinner';
import { FacilityUnit } from '@/types/data-types/facilities';

interface FacilityListProps {
  groupedFacilities: Record<string, FacilityUnit[]>;
  selectedFacilities: FacilityUnit[];
  toggleFacility: (facility: FacilityUnit) => void;
  toggleSelectAll: () => void;
  isFetching: boolean;
  facilitiesLength: number;
}

const FacilityList: React.FC<FacilityListProps> = ({
  groupedFacilities,
  selectedFacilities,
  toggleFacility,
  toggleSelectAll,
  isFetching,
  facilitiesLength,
}) => {
  return (
    <div className="max-h-[calc(100vh-390px)] space-y-4 overflow-auto">
      <div>
        {Object.entries(groupedFacilities).map(([letter, facilities], idx) => (
          <div key={letter} id={letter} className="mb-5">
            <div className="flex items-center justify-between">
              <Text
                style={TextStyle.BodySmMedium}
                value={letter}
                className="text-gray-600"
              />
              {idx === 0 ? (
                <Button
                  onClick={toggleSelectAll}
                  variant="ghost"
                  className="p-0"
                >
                  <Text
                    value={`${selectedFacilities.length === facilitiesLength ? 'Deselect All' : 'Select All'}`}
                    style={TextStyle.BodySmSemiBold}
                    className="text-primary-600"
                  />
                </Button>
              ) : null}
            </div>
            <div>
              {facilities.map((facility) => (
                <div
                  key={facility.id}
                  className="flex items-center space-x-3 border-b-[1px] border-b-gray-200 py-4"
                >
                  <label
                    className="flex w-full cursor-pointer items-center space-x-3"
                    onClick={() => toggleFacility(facility)}
                  >
                    <CustomCheckbox
                      enabled={selectedFacilities.some(
                        (f) => f.id === facility.id,
                      )}
                      onChange={() => toggleFacility(facility)}
                      onClick={(e) => e.stopPropagation()}
                    />

                    <Text
                      style={TextStyle.BodySmMedium}
                      value={facility.name}
                      className="truncate text-gray-600"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}
        {isFetching && (
          <div className="flex items-center justify-center">
            <Spinner />
          </div>
        )}
      </div>
    </div>
  );
};

export default FacilityList;
